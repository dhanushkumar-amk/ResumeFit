import DodoPayments from "dodopayments";
import { Webhook } from "standardwebhooks";
import User from "../models/User.js";

const PLANS = {
  monthly: {
    name: "Monthly Pass",
    amountInRupees: 199,
    credits: 10,
    durationDays: 30,
  },
  lifetime: {
    name: "Lifetime Founder Offer",
    amountInRupees: 1499,
    credits: 20,
    durationDays: null,
  },
};

const getDodoClient = () => {
  const apiKey = process.env.DODO_PAYMENTS_API_KEY;
  if (!apiKey) return null;
  return new DodoPayments({
    bearerToken: apiKey,
    environment: process.env.DODO_PAYMENTS_ENV === "live_mode" ? "live_mode" : "test_mode",
  });
};

const getProductIdForPlan = (plan) => {
  if (plan === "monthly") return process.env.DODO_PRODUCT_MONTHLY || "";
  if (plan === "lifetime") return process.env.DODO_PRODUCT_LIFETIME || "";
  return "";
};

const resolvePlanFromProductId = (productId) => {
  if (!productId) return null;
  if (productId === process.env.DODO_PRODUCT_MONTHLY) return "monthly";
  if (productId === process.env.DODO_PRODUCT_LIFETIME) return "lifetime";
  return null;
};

const applyPlanCreditsToUser = async ({ userId, plan, orderId, paymentId }) => {
  const planConfig = PLANS[plan];
  if (!planConfig || !userId) return null;

  // Idempotency guard: avoid crediting the same paymentId twice
  if (paymentId) {
    const existing = await User.findOne({
      _id: userId,
      "paymentHistory.paymentId": paymentId,
    }).select("-password");
    if (existing) return existing;
  }

  const expiresAt = planConfig.durationDays
    ? new Date(Date.now() + planConfig.durationDays * 24 * 60 * 60 * 1000)
    : null;

  return User.findByIdAndUpdate(
    userId,
    {
      $set: {
        plan,
        planExpiresAt: expiresAt,
      },
      $inc: {
        credits: planConfig.credits,
      },
      $push: {
        paymentHistory: {
          orderId: orderId || `dodo_${Date.now()}`,
          paymentId: paymentId || `pay_${Date.now()}`,
          plan,
          amount: planConfig.amountInRupees,
          status: "paid",
        },
      },
    },
    { new: true }
  ).select("-password");
};

// POST: /api/payments/create-order (creates Dodo Checkout Session)
export const createOrder = async (req, res) => {
  try {
    const userId = req.userId;
    const { plan } = req.body;

    if (!plan || !PLANS[plan]) {
      return res.status(400).json({ message: "Invalid plan selected" });
    }

    const user = await User.findById(userId).select("name email");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const planConfig = PLANS[plan];
    const dodo = getDodoClient();
    const productId = getProductIdForPlan(plan);

    if (dodo && productId) {
      const frontendUrl = (process.env.FRONTEND_URL || "http://localhost:3001").replace(/\/$/, "");
      const session = await dodo.checkoutSessions.create({
        product_cart: [{ product_id: productId, quantity: 1 }],
        customer: {
          email: user.email,
          name: user.name || "ResumeFit User",
        },
        metadata: {
          userId: userId.toString(),
          plan,
        },
        return_url: `${frontendUrl}/app?payment=success&plan=${plan}`,
      });

      return res.status(200).json({
        mode: "dodo",
        sessionId: session.session_id,
        checkoutUrl: session.checkout_url,
        plan,
        planName: planConfig.name,
      });
    }

    // Sandbox fallback if Dodo env vars are not configured
    return res.status(200).json({
      mode: "sandbox",
      orderId: `order_sandbox_${Date.now()}`,
      plan,
      planName: planConfig.name,
    });
  } catch (error) {
    console.error("Create checkout session error:", error);
    return res.status(500).json({ message: error.message || "Failed to create checkout session" });
  }
};

// POST: /api/payments/verify (sandbox fallback verification)
export const verifyPayment = async (req, res) => {
  try {
    const userId = req.userId;
    const { plan, orderId, mode } = req.body;

    if (!plan || !PLANS[plan]) {
      return res.status(400).json({ message: "Invalid plan" });
    }

    if (mode !== "sandbox") {
      return res.status(400).json({
        message: "Live payments are verified automatically via Dodo webhook.",
      });
    }

    const updatedUser = await applyPlanCreditsToUser({
      userId,
      plan,
      orderId: orderId || `sandbox_${Date.now()}`,
      paymentId: `pay_sandbox_${Date.now()}`,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const planConfig = PLANS[plan];
    return res.status(200).json({
      message: `${planConfig.name} activated! ${planConfig.credits} credits added.`,
      user: updatedUser,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Payment verification failed" });
  }
};

// POST: /api/payments/dodo-webhook (mounted with express.raw in server.js)
export const handleDodoWebhook = async (req, res) => {
  try {
    const webhookSecret = process.env.DODO_PAYMENTS_WEBHOOK_KEY;
    if (!webhookSecret) {
      return res.status(500).json({ message: "Webhook secret not configured" });
    }

    const webhook = new Webhook(webhookSecret);
    const rawBody = Buffer.isBuffer(req.body) ? req.body.toString("utf8") : JSON.stringify(req.body);

    let event;
    try {
      event = webhook.verify(rawBody, {
        "webhook-id": req.headers["webhook-id"] || "",
        "webhook-signature": req.headers["webhook-signature"] || "",
        "webhook-timestamp": req.headers["webhook-timestamp"] || "",
      });
    } catch (err) {
      console.error("Dodo webhook signature verification failed:", err.message);
      return res.status(401).json({ error: "Invalid signature" });
    }

    const { type, data } = event || {};

    if (type === "payment.succeeded" && data) {
      const metadata = data.metadata || {};
      let userId = metadata.userId;
      let plan = metadata.plan;

      if (!plan && Array.isArray(data.product_cart) && data.product_cart.length > 0) {
        plan = resolvePlanFromProductId(data.product_cart[0].product_id);
      }

      if (!userId && data.customer?.email) {
        const userByEmail = await User.findOne({ email: data.customer.email }).select("_id");
        if (userByEmail) userId = userByEmail._id.toString();
      }

      if (userId && plan && PLANS[plan]) {
        await applyPlanCreditsToUser({
          userId,
          plan,
          orderId: data.checkout_session_id || data.payment_id,
          paymentId: data.payment_id,
        });
      }
    }

    return res.status(200).json({ received: true });
  } catch (error) {
    console.error("Dodo webhook handler error:", error);
    return res.status(500).json({ error: "Webhook processing failed" });
  }
};
