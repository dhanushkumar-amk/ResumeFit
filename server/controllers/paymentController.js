import crypto from "crypto";
import User from "../models/User.js";

const PLANS = {
  monthly: {
    name: "Monthly Pass",
    amountInPaise: 19900,
    amountInRupees: 199,
    credits: 10,
    durationDays: 30,
  },
  lifetime: {
    name: "Lifetime Founder Offer",
    amountInPaise: 149900,
    amountInRupees: 1499,
    credits: 20,
    durationDays: null,
  },
};

// POST: /api/payments/create-order
export const createOrder = async (req, res) => {
  try {
    const userId = req.userId;
    const { plan } = req.body;

    if (!plan || !PLANS[plan]) {
      return res.status(400).json({ message: "Invalid plan selected" });
    }

    const planConfig = PLANS[plan];
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (keyId && keySecret) {
      const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
      const rzpRes = await fetch("https://api.razorpay.com/v1/orders", {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: planConfig.amountInPaise,
          currency: "INR",
          receipt: `rf_${userId.toString().slice(-8)}_${Date.now()}`,
          notes: { userId: userId.toString(), plan },
        }),
      });

      const order = await rzpRes.json();
      if (!rzpRes.ok) {
        return res.status(502).json({
          message: order?.error?.description || "Failed to create Razorpay order",
        });
      }

      return res.status(200).json({
        mode: "razorpay",
        keyId,
        orderId: order.id,
        amount: order.amount,
        currency: order.currency,
        plan,
        planName: planConfig.name,
      });
    }

    // Sandbox/local mode when Razorpay keys are not configured
    const sandboxOrderId = `order_sandbox_${Date.now()}`;
    return res.status(200).json({
      mode: "sandbox",
      orderId: sandboxOrderId,
      amount: planConfig.amountInPaise,
      currency: "INR",
      plan,
      planName: planConfig.name,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Order creation failed" });
  }
};

// POST: /api/payments/verify
export const verifyPayment = async (req, res) => {
  try {
    const userId = req.userId;
    const {
      plan,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      mode,
    } = req.body;

    if (!plan || !PLANS[plan]) {
      return res.status(400).json({ message: "Invalid plan" });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (mode !== "sandbox") {
      if (!keySecret) {
        return res.status(400).json({ message: "Razorpay secret not configured" });
      }
      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        return res.status(400).json({ message: "Missing payment verification fields" });
      }

      const expectedSignature = crypto
        .createHmac("sha256", keySecret)
        .update(`${razorpay_order_id}|${razorpay_payment_id}`)
        .digest("hex");

      if (expectedSignature !== razorpay_signature) {
        return res.status(400).json({ message: "Invalid payment signature" });
      }
    }

    const planConfig = PLANS[plan];
    const expiresAt = planConfig.durationDays
      ? new Date(Date.now() + planConfig.durationDays * 24 * 60 * 60 * 1000)
      : null;

    const updatedUser = await User.findByIdAndUpdate(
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
            orderId: razorpay_order_id || `sandbox_${Date.now()}`,
            paymentId: razorpay_payment_id || `pay_sandbox_${Date.now()}`,
            plan,
            amount: planConfig.amountInRupees,
            status: "paid",
          },
        },
      },
      { new: true }
    ).select("-password");

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      message: `${planConfig.name} activated! ${planConfig.credits} credits added.`,
      user: updatedUser,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Payment verification failed" });
  }
};
