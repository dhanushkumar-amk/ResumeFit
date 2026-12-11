import test from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import { Webhook } from 'standardwebhooks';

process.env.JWT_SECRET = process.env.JWT_SECRET || 'unit_test_secret';
process.env.IMAGEKIT_PRIVATE_KEY = process.env.IMAGEKIT_PRIVATE_KEY || 'private_unit_test_key';
process.env.OPENAI_API_KEY = process.env.OPENAI_API_KEY || 'sk-unit-test-key';

const { default: protect } = await import('../middlewares/authMiddleware.js');
const { default: User } = await import('../models/User.js');
const { default: Resume } = await import('../models/Resume.js');
const { default: CoverLetter } = await import('../models/CoverLetter.js');
const { createOrder, verifyPayment, handleDodoWebhook } = await import('../controllers/paymentController.js');
const { createResume, getPublicResumeById } = await import('../controllers/resumeController.js');
const { createCoverLetter, deleteCoverLetter } = await import('../controllers/coverLetterController.js');
const { calculateAtsScore, generateCoverLetter } = await import('../controllers/aiController.js');

function mockRes() {
  const res = {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };
  return res;
}

test('authMiddleware: rejects missing token with 401', async () => {
  const req = { headers: {} };
  const res = mockRes();
  let nextCalled = false;

  await protect(req, res, () => {
    nextCalled = true;
  });

  assert.equal(res.statusCode, 401);
  assert.equal(nextCalled, false);
});

test('authMiddleware: rejects invalid token with 401', async () => {
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'unit_test_secret';
  const req = { headers: { authorization: 'invalid.jwt.token' } };
  const res = mockRes();
  let nextCalled = false;

  await protect(req, res, () => {
    nextCalled = true;
  });

  assert.equal(res.statusCode, 401);
  assert.equal(nextCalled, false);
});

test('authMiddleware: attaches userId and calls next() on valid token', async () => {
  process.env.JWT_SECRET = process.env.JWT_SECRET || 'unit_test_secret';
  const token = jwt.sign({ userId: 'user_abc_123' }, process.env.JWT_SECRET);
  const req = { headers: { authorization: token } };
  const res = mockRes();
  let nextCalled = false;

  await protect(req, res, () => {
    nextCalled = true;
  });

  assert.equal(nextCalled, true);
  assert.equal(req.userId, 'user_abc_123');
});

test('paymentController.createOrder: rejects invalid plan with 400', async () => {
  const req = { userId: 'u1', body: { plan: 'enterprise_invalid' } };
  const res = mockRes();

  await createOrder(req, res);

  assert.equal(res.statusCode, 400);
  assert.match(res.body.message, /Invalid plan/i);
});

test('paymentController.verifyPayment: rejects non-sandbox mode with 400', async () => {
  const req = { userId: 'u1', body: { plan: 'monthly', mode: 'dodo' } };
  const res = mockRes();

  await verifyPayment(req, res);

  assert.equal(res.statusCode, 400);
  assert.match(res.body.message, /webhook/i);
});

test('paymentController.handleDodoWebhook: rejects invalid signature with 401', async () => {
  const secretBytes = Buffer.from('test-webhook-secret-key-32-bytes!!');
  process.env.DODO_PAYMENTS_WEBHOOK_KEY = `whsec_${secretBytes.toString('base64')}`;

  const req = {
    headers: {
      'webhook-id': 'msg_123',
      'webhook-timestamp': String(Math.floor(Date.now() / 1000)),
      'webhook-signature': 'v1,invalid_signature',
    },
    body: Buffer.from(JSON.stringify({ type: 'payment.succeeded', data: {} })),
  };
  const res = mockRes();

  await handleDodoWebhook(req, res);

  assert.equal(res.statusCode, 401);
  assert.equal(res.body.error, 'Invalid signature');
});

test('paymentController.handleDodoWebhook: credits user on valid payment.succeeded signature', async () => {
  const secretBytes = Buffer.from('test-webhook-secret-key-32-bytes!!');
  const whSecret = `whsec_${secretBytes.toString('base64')}`;
  process.env.DODO_PAYMENTS_WEBHOOK_KEY = whSecret;

  const origFindOne = User.findOne;
  const origFindByIdAndUpdate = User.findByIdAndUpdate;

  let updateArgs = null;
  User.findOne = () => ({ select: async () => null });
  User.findByIdAndUpdate = (id, update) => {
    updateArgs = { id, update };
    return { select: async () => ({ _id: id, plan: 'monthly', credits: 12 }) };
  };

  try {
    const payload = JSON.stringify({
      type: 'payment.succeeded',
      data: {
        payment_id: 'pay_unit_999',
        checkout_session_id: 'cks_unit_999',
        metadata: { userId: 'user_unit_1', plan: 'monthly' },
      },
    });
    const wh = new Webhook(whSecret);
    const msgId = 'msg_unit_999';
    const timestamp = new Date();
    const sig = wh.sign(msgId, timestamp, payload);

    const req = {
      headers: {
        'webhook-id': msgId,
        'webhook-timestamp': String(Math.floor(timestamp.getTime() / 1000)),
        'webhook-signature': sig,
      },
      body: Buffer.from(payload),
    };
    const res = mockRes();

    await handleDodoWebhook(req, res);

    assert.equal(res.statusCode, 200);
    assert.deepEqual(res.body, { received: true });
    assert.equal(updateArgs.id, 'user_unit_1');
    assert.equal(updateArgs.update.$set.plan, 'monthly');
    assert.equal(updateArgs.update.$inc.credits, 10);
    assert.equal(updateArgs.update.$push.paymentHistory.paymentId, 'pay_unit_999');
  } finally {
    User.findOne = origFindOne;
    User.findByIdAndUpdate = origFindByIdAndUpdate;
  }
});

test('resumeController.createResume: creates resume with classic defaults', async () => {
  const origCreate = Resume.create;
  let captured = null;
  Resume.create = async (doc) => {
    captured = doc;
    return { _id: 'res_1', ...doc };
  };

  try {
    const req = { userId: 'u1', body: { title: '  Backend Resume  ' } };
    const res = mockRes();
    await createResume(req, res);

    assert.equal(res.statusCode, 201);
    assert.equal(captured.title, 'Backend Resume');
    assert.equal(captured.template, 'classic');
    assert.equal(captured.public, false);
  } finally {
    Resume.create = origCreate;
  }
});

test('resumeController.getPublicResumeById: returns 404 when private or missing', async () => {
  const origFindOne = Resume.findOne;
  Resume.findOne = async () => null;
  try {
    const req = { params: { resumeId: 'missing_id' } };
    const res = mockRes();
    await getPublicResumeById(req, res);
    assert.equal(res.statusCode, 404);
  } finally {
    Resume.findOne = origFindOne;
  }
});

test('coverLetterController.createCoverLetter: pre-fills sender_info and template from linked resume', async () => {
  const origResumeFindOne = Resume.findOne;
  const origClCreate = CoverLetter.create;

  Resume.findOne = async () => ({
    template: 'modern',
    accent_color: '#15803D',
    personal_info: {
      full_name: 'Ananya Iyer',
      profession: 'Backend Engineer',
      email: 'ananya@iyer.dev',
      phone: '+91 9876543210',
      location: 'Bengaluru',
      linkedin: 'https://linkedin.com/in/ananya',
      website: 'https://iyer.dev',
    },
  });

  let createdDoc = null;
  CoverLetter.create = async (doc) => {
    createdDoc = doc;
    return { _id: 'cl_1', ...doc };
  };

  try {
    const req = {
      userId: 'u1',
      body: { resumeId: 'res_1', jobTitle: 'Staff Engineer', companyName: 'Stripe' },
    };
    const res = mockRes();
    await createCoverLetter(req, res);

    assert.equal(res.statusCode, 201);
    assert.equal(createdDoc.title, 'Staff Engineer - Stripe');
    assert.equal(createdDoc.template, 'modern');
    assert.equal(createdDoc.accent_color, '#15803D');
    assert.equal(createdDoc.sender_info.email, 'ananya@iyer.dev');
  } finally {
    Resume.findOne = origResumeFindOne;
    CoverLetter.create = origClCreate;
  }
});

test('coverLetterController.deleteCoverLetter: returns 404 if not found', async () => {
  const origDelete = CoverLetter.findOneAndDelete;
  CoverLetter.findOneAndDelete = async () => null;
  try {
    const req = { userId: 'u1', params: { id: 'cl_missing' } };
    const res = mockRes();
    await deleteCoverLetter(req, res);
    assert.equal(res.statusCode, 404);
  } finally {
    CoverLetter.findOneAndDelete = origDelete;
  }
});

test('aiController: blocks ATS score and Cover Letter generation with 403 when credits === 0', async () => {
  const origFindById = User.findById;
  User.findById = () => ({
    select: async () => ({ _id: 'u1', credits: 0, plan: 'free' }),
  });

  try {
    const atsReq = { userId: 'u1', body: { resumeText: 'My resume', jobTitle: 'Engineer' } };
    const atsRes = mockRes();
    await calculateAtsScore(atsReq, atsRes);
    assert.equal(atsRes.statusCode, 403);
    assert.match(atsRes.body.message, /No credits remaining/i);

    const clReq = { userId: 'u1', body: { jobTitle: 'Engineer', companyName: 'Acme' } };
    const clRes = mockRes();
    await generateCoverLetter(clReq, clRes);
    assert.equal(clRes.statusCode, 403);
    assert.match(clRes.body.message, /No credits remaining/i);
  } finally {
    User.findById = origFindById;
  }
});
