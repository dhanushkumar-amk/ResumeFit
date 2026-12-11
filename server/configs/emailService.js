import { Resend } from 'resend';

let resendClient = null;

const getResend = () => {
  if (!resendClient) {
    const apiKey = process.env.RESEND_API_KEY || 're_ViAoKQZq_P6q7yamNSUw7RBbpqaBPmSZg';
    resendClient = new Resend(apiKey);
  }
  return resendClient;
};

const SENDER = process.env.SENDER_EMAIL || 'onboarding@resend.dev';

export const sendPasswordResetEmail = async ({ to, name, otp }) => {
  const resend = getResend();

  // Split OTP into 6 individual digits for clean box rendering
  const digits = String(otp).split('');

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
  <title>ResumeFit Verification Code</title>
  <style>
    /* Prevent Gmail blue links */
    a[x-apple-data-detectors] {
      color: inherit !important;
      text-decoration: none !important;
      font-size: inherit !important;
      font-family: inherit !important;
      font-weight: inherit !important;
      line-height: inherit !important;
    }
    u + #body a {
      color: inherit !important;
      text-decoration: none !important;
    }
  </style>
</head>
<body id="body" style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; padding: 48px 16px;">
    <tr>
      <td align="center">
        <!-- Main Card Container -->
        <table role="presentation" width="100%" style="max-width: 480px; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);">
          
          <!-- Brand Logo Header -->
          <tr>
            <td style="padding: 36px 36px 20px 36px; text-align: left;">
              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="background-color: #16a34a; width: 36px; height: 36px; border-radius: 10px; text-align: center; vertical-align: middle;">
                    <span style="font-size: 20px; line-height: 36px; color: #ffffff;">🎓</span>
                  </td>
                  <td style="padding-left: 12px;">
                    <span style="font-size: 20px; font-weight: 800; color: #0f172a; letter-spacing: -0.5px;">ResumeFit</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Divider -->
          <tr>
            <td style="padding: 0 36px;">
              <div style="border-top: 1px solid #f1f5f9; width: 100%;"></div>
            </td>
          </tr>

          <!-- Main Content -->
          <tr>
            <td style="padding: 28px 36px 36px 36px;">
              <h1 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #0f172a; letter-spacing: -0.4px;">
                Verification code
              </h1>

              <p style="margin: 0 0 24px 0; font-size: 14px; line-height: 1.6; color: #475569;">
                Hi ${name || 'there'},<br/>
                Please use the verification code below to reset your <strong>ResumeFit</strong> password:
              </p>

              <!-- 6-Digit Individual OTP Display -->
              <table role="presentation" cellspacing="0" cellpadding="0" align="center" style="margin: 28px auto;">
                <tr>
                  ${digits.map((d) => `
                    <td style="padding: 0 4px;">
                      <div style="width: 46px; height: 54px; line-height: 54px; text-align: center; background-color: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 10px; font-size: 26px; font-weight: 800; color: #0f172a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, monospace; box-shadow: inset 0 1px 2px rgba(0,0,0,0.03);">
                        <span style="color: #0f172a !important; text-decoration: none !important;">${d}</span>
                      </div>
                    </td>
                  `).join('')}
                </tr>
              </table>

              <!-- Expiry Note -->
              <p style="margin: 0 0 24px 0; text-align: center; font-size: 13px; color: #64748b; font-weight: 500;">
                ⏱ This code expires in <strong style="color: #0f172a;">10 minutes</strong>.
              </p>

              <!-- Security Warning Box -->
              <div style="background-color: #f8fafc; border-left: 3px solid #16a34a; border-radius: 4px; padding: 12px 14px; margin-top: 24px;">
                <p style="margin: 0; font-size: 12px; line-height: 1.5; color: #475569;">
                  <strong>Didn't request this?</strong> You can safely ignore this email. Someone may have entered your email address by mistake. Your account remains completely secure.
                </p>
              </div>
            </td>
          </tr>

          <!-- Modern Sleek Footer -->
          <tr>
            <td style="background-color: #f8fafc; border-top: 1px solid #f1f5f9; padding: 24px 36px; text-align: center;">
              <p style="margin: 0 0 6px 0; font-size: 12px; color: #64748b; font-weight: 500;">
                ResumeFit • Smart AI Resume Tailoring & ATS Scoring
              </p>
              <p style="margin: 0; font-size: 11px; color: #94a3b8; line-height: 1.4;">
                This is an automated security email sent to ${to}.<br/>
                © ${new Date().getFullYear()} ResumeFit. All rights reserved.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

  try {
    const { data, error } = await resend.emails.send({
      from: `ResumeFit <${SENDER}>`,
      to: [to],
      subject: `${otp} is your ResumeFit verification code`,
      html,
    });

    if (error) {
      console.error('Resend error:', error);
      throw new Error(error.message || 'Failed to send email via Resend');
    }

    return data;
  } catch (err) {
    console.error('Error sending password reset email:', err);
    throw err;
  }
};

export const sendWelcomeEmail = async ({ to, name }) => {
  const resend = getResend();

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to ResumeFit</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; padding: 48px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 480px; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);">
          <tr>
            <td style="padding: 36px 36px 20px 36px;">
              <table role="presentation" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="background-color: #16a34a; width: 36px; height: 36px; border-radius: 10px; text-align: center; vertical-align: middle;">
                    <span style="font-size: 20px; line-height: 36px; color: #ffffff;">🎓</span>
                  </td>
                  <td style="padding-left: 12px;">
                    <span style="font-size: 20px; font-weight: 800; color: #0f172a; letter-spacing: -0.5px;">ResumeFit</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 0 36px;"><div style="border-top: 1px solid #f1f5f9; width: 100%;"></div></td>
          </tr>
          <tr>
            <td style="padding: 28px 36px 36px 36px;">
              <h1 style="margin: 0 0 12px 0; font-size: 22px; font-weight: 700; color: #0f172a;">Welcome to ResumeFit!</h1>
              <p style="margin: 0 0 20px 0; font-size: 14px; line-height: 1.6; color: #475569;">
                Hi ${name || 'there'},<br/>
                Your account is ready. Tailor your resume to any job description in 60 seconds, check your ATS match score, and generate interview-ready LaTeX resumes.
              </p>
              <div style="margin: 28px 0; text-align: center;">
                <a href="${(process.env.FRONTEND_URL || 'http://localhost:3001').replace(/\/$/, '')}/app" style="background-color: #16a34a; color: #ffffff; text-decoration: none; padding: 12px 32px; border-radius: 10px; font-weight: 600; font-size: 14px; display: inline-block;">
                  Launch ResumeFit
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f8fafc; border-top: 1px solid #f1f5f9; padding: 20px 36px; text-align: center; font-size: 11px; color: #94a3b8;">
              © ${new Date().getFullYear()} ResumeFit. Built for ambitious candidates.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

  try {
    const { data, error } = await resend.emails.send({
      from: `ResumeFit <${SENDER}>`,
      to: [to],
      subject: 'Welcome to ResumeFit! 🚀 Tailor your resume in 60 seconds',
      html,
    });
    return data;
  } catch (err) {
    console.error('Error sending welcome email:', err);
    return null;
  }
};

export const sendEmailVerifyOtpEmail = async ({ to, name, otp }) => {
  const resend = getResend();
  const html = `
    <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e4e4e7; border-radius: 12px;">
      <h2 style="margin: 0 0 12px; color: #09090b;">Verify your email address</h2>
      <p style="color: #52525b; font-size: 14px; line-height: 1.5;">
        Hi ${name || 'there'}, use the 6-digit code below to verify your ResumeFit account email:
      </p>
      <div style="margin: 24px 0; padding: 16px; background: #fafafa; border: 1px solid #e4e4e7; border-radius: 8px; text-align: center; font-size: 28px; font-weight: 600; letter-spacing: 6px; color: #15803d;">
        ${otp}
      </div>
      <p style="color: #71717a; font-size: 12px;">This code expires in 15 minutes.</p>
    </div>
  `;

  const { data, error } = await resend.emails.send({
    from: `ResumeFit <${SENDER}>`,
    to: [to],
    subject: `${otp} is your ResumeFit email verification code`,
    html,
  });

  if (error) {
    throw new Error(error.message || 'Failed to send verification email');
  }
  return data;
};

export const sendContactEmail = async ({ name, email, subject, message }) => {
  const resend = getResend();
  const supportTo = process.env.SUPPORT_EMAIL || SENDER;

  const html = `
    <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; border: 1px solid #e4e4e7; border-radius: 12px;">
      <h2 style="margin: 0 0 12px; color: #09090b;">New Contact Support Message</h2>
      <p style="font-size: 13px; color: #52525b; margin: 4px 0;"><strong>From:</strong> ${name} (${email})</p>
      <p style="font-size: 13px; color: #52525b; margin: 4px 0;"><strong>Subject:</strong> ${subject}</p>
      <hr style="border: none; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
      <p style="font-size: 14px; color: #18181b; white-space: pre-line; line-height: 1.6;">${message}</p>
    </div>
  `;

  try {
    const { data } = await resend.emails.send({
      from: `ResumeFit Contact <${SENDER}>`,
      to: [supportTo],
      replyTo: email,
      subject: `[ResumeFit Support] ${subject}`,
      html,
    });
    return data;
  } catch (err) {
    console.error('Contact email send warning:', err.message);
    return null;
  }
};
