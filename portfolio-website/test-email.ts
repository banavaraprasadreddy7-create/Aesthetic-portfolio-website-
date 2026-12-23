import 'dotenv/config';
import nodemailer from 'nodemailer';

async function testEmail() {
  const user = process.env.EMAIL_USER || process.env.SMTP_USER;
  const pass = process.env.EMAIL_PASSWORD || process.env.SMTP_PASS;
  const receiver = process.env.CONTACT_TO_EMAIL || 'banavaraprasadreddy7@gmail.com';

  console.log('--------------------------------------------------');
  console.log('📧 ECE Portfolio Email Delivery Test');
  console.log('--------------------------------------------------');
  console.log(`Sender Account  : ${user}`);
  console.log(`Target Inbox    : ${receiver}`);
  console.log('--------------------------------------------------');

  if (!user || !pass || pass.trim().length === 0) {
    console.error('❌ ERROR: EMAIL_PASSWORD is empty in your .env file!');
    return;
  }

  try {
    const host = process.env.EMAIL_HOST || process.env.SMTP_HOST || 'smtp.gmail.com';
    const port = Number(process.env.EMAIL_PORT || process.env.SMTP_PORT || 587);
    console.log(`Connecting to SMTP server (${host}:${port})...`);
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: process.env.SMTP_SECURE === 'true' || port === 465,
      auth: { 
        user: user.trim(), 
        pass: pass.trim().replace(/\s+/g, '') 
      }
    });

    console.log('Verifying SMTP connection credentials...');
    await transporter.verify();
    console.log('✅ SMTP credentials verified successfully!');

    console.log(`Sending test email to ${receiver}...`);
    const info = await transporter.sendMail({
      from: `"ECE Portfolio Test" <${user}>`,
      to: receiver,
      subject: '⚡ ECE Portfolio - Live Test Email Verification',
      text: 'Congratulations! Your portfolio backend email delivery is working and verified live.',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #0f172a; color: #f8fafc; border-radius: 12px; border: 1px solid #1e293b;">
          <h2 style="color: #38bdf8; border-bottom: 2px solid #1e293b; padding-bottom: 12px; margin-top: 0;">
            ⚡ ECE Portfolio Email System Online!
          </h2>
          <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">
            Your portfolio email receiver is now fully configured and authenticated with Gmail.
          </p>
          <div style="background-color: #1e293b; padding: 16px; border-radius: 8px; border-left: 4px solid #38bdf8; margin: 16px 0;">
            <p style="margin: 0; color: #38bdf8; font-weight: bold;">Status: 100% OPERATIONAL</p>
            <p style="margin: 4px 0 0 0; color: #94a3b8; font-size: 13px;">Whenever someone submits a message on your site, it will be delivered directly to this inbox.</p>
          </div>
          <p style="color: #64748b; font-size: 12px; margin-top: 20px;">
            Timestamp: ${new Date().toLocaleString()}
          </p>
        </div>
      `
    });

    console.log(`🎉 SUCCESS! Test email delivered. Message ID: ${info.messageId}`);
    console.log(`📨 Check your inbox at: ${receiver}`);
  } catch (error) {
    console.error('❌ Failed to send email via SMTP:', error);
  }
}

testEmail();
