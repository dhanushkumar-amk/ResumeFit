import test from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = process.env.E2E_BASE_URL || 'http://localhost:3000';

const uniqueId = `${Date.now()}_${Math.floor(Math.random() * 10000)}`;
const testUser = {
  name: `E2E Tester ${uniqueId}`,
  email: `e2e_${uniqueId}@resumefit.test`,
  password: 'TestPassword123!',
};

let authToken = '';
let resumeId = '';
let coverLetterId = '';

async function request(path, { method = 'GET', token, body, isFormData = false } = {}) {
  const headers = {};
  if (token) headers.Authorization = token;
  if (body && !isFormData) headers['Content-Type'] = 'application/json';

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  });

  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { raw: text };
  }
  return { status: res.status, data: json };
}

test('1. Health check returns 200', async () => {
  const { status, data } = await request('/');
  assert.equal(status, 200);
  assert.match(data.raw || '', /Server is live/i);
});

test('2. Auth: register, login, profile update, and protected route guard', async () => {
  const unauth = await request('/api/users/data');
  assert.equal(unauth.status, 401);

  const reg = await request('/api/users/register', {
    method: 'POST',
    body: testUser,
  });
  assert.equal(reg.status, 201, `Register failed: ${JSON.stringify(reg.data)}`);
  assert.ok(reg.data.token);
  assert.equal(reg.data.user.credits, 2);

  const login = await request('/api/users/login', {
    method: 'POST',
    body: { email: testUser.email, password: testUser.password },
  });
  assert.equal(login.status, 200);
  authToken = login.data.token;

  const profile = await request('/api/users/profile', {
    method: 'PUT',
    token: authToken,
    body: { name: 'E2E Updated Name' },
  });
  assert.equal(profile.status, 200);
  assert.equal(profile.data.user.name, 'E2E Updated Name');
});

test('3. Resume CRUD, template update, and public share view', async () => {
  const created = await request('/api/resumes/create', {
    method: 'POST',
    token: authToken,
    body: { title: 'E2E Software Engineer Resume' },
  });
  assert.equal(created.status, 201);
  resumeId = created.data.resume._id;
  assert.ok(resumeId);

  const list = await request('/api/users/resumes', { token: authToken });
  assert.equal(list.status, 200);
  assert.ok(list.data.resumes.some((r) => r._id === resumeId));

  const form = new FormData();
  form.append('resumeId', resumeId);
  form.append(
    'resumeData',
    JSON.stringify({
      template: 'modern',
      public: true,
      professional_summary: 'Full-stack engineer building Node.js and React systems.',
      personal_info: {
        full_name: 'E2E Updated Name',
        email: testUser.email,
        profession: 'Backend Engineer',
      },
      skills: [{ category: 'Backend', skills: ['Node.js', 'MongoDB', 'Docker'] }],
    })
  );

  const updated = await request('/api/resumes/update', {
    method: 'PUT',
    token: authToken,
    body: form,
    isFormData: true,
  });
  assert.equal(updated.status, 200);
  assert.equal(updated.data.resume.template, 'modern');
  assert.equal(updated.data.resume.public, true);

  const pub = await request(`/api/resumes/public/${resumeId}`);
  assert.equal(pub.status, 200);
  assert.equal(pub.data.resume._id, resumeId);
});

test('4. Cover Letter CRUD linked to Resume', async () => {
  const created = await request('/api/cover-letters/create', {
    method: 'POST',
    token: authToken,
    body: {
      resumeId,
      jobTitle: 'Backend Engineer',
      companyName: 'Acme Corp',
    },
  });
  assert.equal(created.status, 201);
  coverLetterId = created.data.coverLetter._id;
  assert.equal(created.data.coverLetter.sender_info.email, testUser.email);

  const list = await request('/api/cover-letters/user', { token: authToken });
  assert.equal(list.status, 200);
  assert.ok(list.data.coverLetters.some((c) => c._id === coverLetterId));

  const updated = await request(`/api/cover-letters/update/${coverLetterId}`, {
    method: 'PUT',
    token: authToken,
    body: {
      template: 'minimal',
      opening_paragraph: 'I am excited to apply for the Backend Engineer role at Acme Corp.',
    },
  });
  assert.equal(updated.status, 200);
  assert.equal(updated.data.coverLetter.template, 'minimal');
});

test('5. AI generation & credit enforcement (2 -> 1 -> 0 -> 403)', async () => {
  const clGen = await request('/api/ai/generate-cover-letter', {
    method: 'POST',
    token: authToken,
    body: {
      resumeId,
      jobTitle: 'Backend Engineer',
      companyName: 'Acme Corp',
      jobDescription: 'Looking for Node.js, MongoDB, and REST API experience.',
      tone: 'professional',
    },
  });
  assert.equal(clGen.status, 200, `AI cover letter failed: ${JSON.stringify(clGen.data)}`);
  assert.ok(clGen.data.coverLetterContent.opening_paragraph);
  assert.equal(clGen.data.remainingCredits, 1);

  const ats = await request('/api/ai/ats-score', {
    method: 'POST',
    token: authToken,
    body: {
      resumeText: 'Backend Engineer with 3 years of Node.js, Express, MongoDB, Docker, and REST APIs.',
      jobTitle: 'Backend Engineer',
      jobDescription: 'Node.js, MongoDB, Docker, Kubernetes',
    },
  });
  assert.equal(ats.status, 200, `ATS score failed: ${JSON.stringify(ats.data)}`);
  assert.equal(typeof ats.data.data.overallScore, 'number');
  assert.equal(ats.data.remainingCredits, 0);

  const blocked = await request('/api/ai/ats-score', {
    method: 'POST',
    token: authToken,
    body: {
      resumeText: 'Backend Engineer with Node.js.',
      jobTitle: 'Backend Engineer',
    },
  });
  assert.equal(blocked.status, 403);
  assert.match(blocked.data.message, /No credits remaining/i);
});

test('6. Dodo Payments Checkout Session creation', async () => {
  const checkout = await request('/api/payments/create-order', {
    method: 'POST',
    token: authToken,
    body: { plan: 'monthly' },
  });
  assert.equal(checkout.status, 200, `Checkout failed: ${JSON.stringify(checkout.data)}`);
  assert.equal(checkout.data.mode, 'dodo');
  assert.match(checkout.data.checkoutUrl, /^https:\/\/.*dodopayments\.com/);
});

test('7. Contact form validation and submission', async () => {
  const bad = await request('/api/contact', {
    method: 'POST',
    body: { name: 'Tester' },
  });
  assert.equal(bad.status, 400);

  const ok = await request('/api/contact', {
    method: 'POST',
    body: {
      name: 'E2E Tester',
      email: testUser.email,
      subject: 'E2E Smoke Test',
      message: 'Automated E2E verification message.',
    },
  });
  assert.equal(ok.status, 200);
});

test('8. Cleanup deletes cover letter, resume, and test user', async () => {
  const delCl = await request(`/api/cover-letters/delete/${coverLetterId}`, {
    method: 'DELETE',
    token: authToken,
  });
  assert.equal(delCl.status, 200);

  const delRes = await request(`/api/resumes/delete/${resumeId}`, {
    method: 'DELETE',
    token: authToken,
  });
  assert.equal(delRes.status, 200);

  const delUser = await request('/api/users/account', {
    method: 'DELETE',
    token: authToken,
  });
  assert.equal(delUser.status, 200);
});
