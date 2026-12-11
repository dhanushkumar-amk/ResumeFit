import test from 'node:test';
import assert from 'node:assert/strict';

import { generateResumeLatex } from '../src/utils/latexExport.js';
import authReducer, { login, logout, updateUser, setLoading } from '../src/store/authSlice.js';

test('latexExport.generateResumeLatex: produces valid LaTeX document and escapes special characters', () => {
  const tex = generateResumeLatex({
    personal_info: {
      full_name: 'Ananya & Iyer',
      profession: 'R&D Engineer (100% Uptime)',
      email: 'ananya@iyer.dev',
      phone: '+91 9876543210',
      location: 'Bengaluru, IN',
      linkedin: 'https://linkedin.com/in/ananya',
    },
    professional_summary: '<p>Saved $500K &amp; reduced latency by 40%.</p>',
    skills: [{ category: 'Cloud_Infra', skills: ['Docker', 'C++', 'K8s'] }],
    experience: [
      {
        position: 'Senior Engineer',
        company: 'Stripe & Co',
        start_date: '2023-01',
        is_current: true,
        description: '• Built APIs with 99.9% SLA\n• Cut $10K/mo spend',
      },
    ],
    project: [
      {
        name: 'ATS_Engine',
        type: 'Fullstack',
        date: '2025',
        description: '• Scored resumes with #1 accuracy',
      },
    ],
    education: [
      {
        institution: 'PSG Tech',
        degree: 'B.E.',
        field: 'CSE',
        graduation_date: '2022',
        gpa: '9.1',
      },
    ],
    achievements: ['Won Hackathon #1'],
    certificates: [{ name: 'AWS SAA', issuer: 'Amazon', date: '2024' }],
  });

  assert.match(tex, /^\\documentclass\[letterpaper,10\.5pt\]\{article\}/);
  assert.match(tex, /\\end\{document\}$/);
  assert.ok(tex.includes('Ananya \\& Iyer'));
  assert.ok(tex.includes('100\\% Uptime'));
  assert.ok(tex.includes('\\$500K'));
  assert.ok(tex.includes('Cloud\\_Infra'));
  assert.ok(tex.includes('\\#1 accuracy'));
  assert.ok(!tex.includes('<p>'));
  assert.ok(tex.includes('\\section*{Experience}'));
  assert.ok(tex.includes('\\section*{Education}'));
  assert.ok(tex.includes('\\section*{Achievements}'));
  assert.ok(tex.includes('\\section*{Certifications}'));
});

test('authSlice: login, updateUser, setLoading, and logout work as expected', () => {
  let state = authReducer(undefined, { type: '@@INIT' });
  assert.equal(state.token, null);
  assert.equal(state.user, null);
  assert.equal(state.loading, true);

  state = authReducer(
    state,
    login({
      token: 'jwt_123',
      user: { name: 'Dhanush', email: 'd@example.com', credits: 2, plan: 'free' },
    })
  );
  assert.equal(state.token, 'jwt_123');
  assert.equal(state.user.credits, 2);

  state = authReducer(state, updateUser({ credits: 12, plan: 'monthly', isEmailVerified: true }));
  assert.equal(state.user.name, 'Dhanush');
  assert.equal(state.user.credits, 12);
  assert.equal(state.user.plan, 'monthly');
  assert.equal(state.user.isEmailVerified, true);

  state = authReducer(state, setLoading(false));
  assert.equal(state.loading, false);

  state = authReducer(state, logout());
  assert.equal(state.token, '');
  assert.equal(state.user, null);
});
