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

  const html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reset Your Password - ResumeFit</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; padding: 40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 520px; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
          <!-- Header Banner -->
          <tr>
            <td style="background: linear-gradient(135deg, #16a34a 0%, #15803d 100%); padding: 32px 24px; text-align: center;">
              <table role="presentation" align="center" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="background-color: #ffffff; width: 44px; height: 44px; border-radius: 10px; text-align: center; vertical-align: middle;">
                    <span style="font-size: 24px; line-height: 44px;">🎓</span>
                  </td>
                  <td style="padding-left: 12px; text-align: left;">
                    <div style="font-size: 22px; font-weight: 800; color: #ffffff; letter-spacing: -0.5px;">ResumeFit</div>
                    <div style="font-size: 11px; color: #dcfce7; font-weight: 500;">Tailor in 60s • Beat the ATS</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Content Body -->
          <tr>
            <td style="padding: 32px 32px 24px 32px;">
              <h1 style="margin: 0 0 12px 0; font-size: 20px; font-weight: 700; color: #0f172a;">Password Reset Verification</h1>
              <p style="margin: 0 0 20px 0; font-size: 14px; line-height: 1.6; color: #475569;">
                Hi ${name || 'there'}, we received a request to reset your password for your <strong>ResumeFit</strong> account. Use the one-time verification code below to proceed:
              </p>

              <!-- OTP Highlight Card -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin: 24px 0;">
                <tr>
                  <td align="center" style="background-color: #f0fdf4; border: 2px dashed #86efac; border-radius: 12px; padding: 24px 16px;">
                    <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: #15803d; letter-spacing: 1.5px; margin-bottom: 8px;">Your 6-Digit OTP Code</div>
                    <div style="font-size: 34px; font-weight: 800; letter-spacing: 8px; color: #166534; font-family: 'Courier New', Courier, monospace; margin: 0;">${otp}</div>
                    <div style="font-size: 12px; color: #64748b; margin-top: 8px;">⏱ Valid for <strong>10 minutes</strong> only</div>
                  </td>
                </tr>
              </table>

              <p style="margin: 20px 0 0 0; font-size: 13px; line-height: 1.6; color: #64748b;">
                <strong>Security Alert:</strong> If you did not request this password reset, please ignore this email or make sure your account is secure. Never share this OTP with anyone.
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f8fafc; border-top: 1px solid #f1f5f9; padding: 20px 32px; text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #94a3b8; line-height: 1.5;">
                ResumeFit • Smart AI Resume Tailoring & ATS Scoring<br/>
                This is an automated security email. Please do not reply directly.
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
      subject: `${otp} is your ResumeFit password reset code`,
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
  <title>Welcome to ResumeFit</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f8fafc; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color: #f8fafc; padding: 40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" style="max-width: 520px; background-color: #ffffff; border-radius: 16px; border: 1px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);">
          <tr>
            <td style="background: linear-gradient(135deg, #16a34a 0%, #15803d 100%); padding: 32px 24px; text-align: center;">
              <div style="font-size: 24px; font-weight: 800; color: #ffffff;">🎓 Welcome to ResumeFit!</div>
              <div style="font-size: 13px; color: #dcfce7; margin-top: 4px;">Tailor your resume in 60 seconds.</div>
            </td>
          </tr>
          <tr>
            <td style="padding: 32px;">
              <h2 style="font-size: 18px; margin: 0 0 12px 0;">Hi ${name || 'there'},</h2>
              <p style="font-size: 14px; line-height: 1.6; color: #475569; margin: 0 0 16px 0;">
                Your account is ready! With ResumeFit, you can check ATS match scores, discover missing keywords, and export crisp LaTeX-built PDFs in under 60 seconds.
              </p>
              <div style="text-align: center; margin: 28px 0;">
                <a href="http://localhost:3001/app" style="background-color: #16a34a; color: #ffffff; text-decoration: none; padding: 12px 28px; border-radius: 9999px; font-weight: 600; font-size: 14px; display: inline-block;">
                  Launch ResumeFit
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f8fafc; border-top: 1px solid #f1f5f9; padding: 16px 32px; text-align: center; font-size: 12px; color: #94a3b8;">
              ResumeFit • Built for job seekers, freshers, and developers.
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
    // Non-blocking on welcome
    return null;
  }
};
