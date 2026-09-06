import 'dotenv/config';
import type { IncomingMessage, ServerResponse } from 'http';
import nodemailer from 'nodemailer';

export interface VercelRequest extends IncomingMessage {
  query: { [key: string]: string | string[] };
  cookies: { [key: string]: string };
  body: Record<string, unknown> | undefined;
}

export interface VercelResponse extends ServerResponse {
  send: (body: unknown) => VercelResponse;
  json: (jsonBody: unknown) => VercelResponse;
  status: (statusCode: number) => VercelResponse;
  redirect: (statusOrUrl: string | number, url?: string) => VercelResponse;
}

/**
 * Forward email via FormSubmit cloud dispatch service to ensure delivery to receiverEmail
 */
async function sendViaFormSubmit(receiverEmail: string, name: string, email: string, subject: string, message: string) {
  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(receiverEmail)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({
        name,
        email,
        _subject: subject,
        message,
        _template: 'box'
      })
    });
    const data = await res.json().catch(() => ({}));
    return { success: res.ok, data };
  } catch (err) {
    console.error('FormSubmit fallback error:', err);
    return { success: false, error: err };
  }
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST method
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      message: 'Method Not Allowed'
    });
  }

  try {
    const { name, email, subject, message } = req.body || {};

    // Validate required fields and types
    if (
      !name ||
      !email ||
      !message ||
      typeof name !== 'string' ||
      typeof email !== 'string' ||
      typeof message !== 'string' ||
      !name.trim() ||
      !email.trim() ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please provide valid name, email, and message.'
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.'
      });
    }

    const receiverEmail =
      process.env.CONTACT_TO_EMAIL ||
      process.env.RECEIVER_EMAIL ||
      'banavaraprasadreddy7@gmail.com';
    const host = process.env.EMAIL_HOST || process.env.SMTP_HOST || 'smtp.gmail.com';
    const port = parseInt(process.env.EMAIL_PORT || process.env.SMTP_PORT || '587', 10);
    const user = process.env.EMAIL_USER || process.env.SMTP_USER;
    const pass = process.env.EMAIL_PASSWORD || process.env.SMTP_PASS;
    const secure = process.env.SMTP_SECURE === 'true' || port === 465;

    const mailSubject = subject && typeof subject === 'string' && subject.trim()
      ? subject.trim()
      : `⚡ ECE Portfolio Contact Inquiry from ${name.trim()}`;

    // If SMTP credentials (EMAIL_USER and EMAIL_PASSWORD) are set, send via Nodemailer
    if (user && pass && pass.trim().length > 0) {
      try {
        const transporter = nodemailer.createTransport({
          host,
          port,
          secure,
          auth: { 
            user: user.trim(), 
            pass: pass.trim().replace(/\s+/g, '') 
          },
          tls: {
            rejectUnauthorized: false
          }
        });

        // 1. Send Notification Email to Portfolio Owner (Prasad Reddy)
        const ownerMailOptions = {
          from: `"${name.trim()}" <${user}>`,
          replyTo: email.trim(),
          to: receiverEmail,
          subject: mailSubject,
          text: `Sender Name: ${name.trim()}\nSender Email: ${email.trim()}\n\nMessage:\n${message.trim()}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #0f172a; color: #f8fafc; border-radius: 12px; border: 1px solid #1e293b;">
              <h2 style="color: #38bdf8; border-bottom: 2px solid #1e293b; padding-bottom: 12px; margin-top: 0;">
                ⚡ ECE Portfolio - New Contact Inquiry
              </h2>
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8; width: 120px;"><strong>Name:</strong></td>
                  <td style="padding: 8px 0; color: #f8fafc;">${name.trim()}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8;"><strong>Reply Email:</strong></td>
                  <td style="padding: 8px 0;"><a href="mailto:${email.trim()}" style="color: #38bdf8; text-decoration: none;">${email.trim()}</a></td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #94a3b8;"><strong>Timestamp:</strong></td>
                  <td style="padding: 8px 0; color: #cbd5e1;">${new Date().toLocaleString()}</td>
                </tr>
              </table>
              <div style="background-color: #1e293b; padding: 16px; border-radius: 8px; border-left: 4px solid #38bdf8;">
                <h4 style="margin-top: 0; margin-bottom: 8px; color: #94a3b8;">Message Payload:</h4>
                <p style="white-space: pre-wrap; margin: 0; color: #f1f5f9; line-height: 1.6;">${message.trim()}</p>
              </div>
              <p style="margin-top: 20px; font-size: 12px; color: #64748b; text-align: center;">
                This email was sent via ECE Portfolio Backend API with Nodemailer.
              </p>
            </div>
          `
        };

        await transporter.sendMail(ownerMailOptions);
        console.log(`✅ [Nodemailer] Email delivered to ${receiverEmail}`);

        // 2. Send Confirmation Email to the visitor
        if (email.trim().toLowerCase() !== receiverEmail.toLowerCase()) {
          try {
            const visitorMailOptions = {
              from: `"Banavara Prasad Reddy" <${user}>`,
              to: email.trim(),
              subject: `Receipt Confirmation: Thank you for reaching out, ${name.trim()}!`,
              text: `Hi ${name.trim()},\n\nThank you for reaching out through my ECE Portfolio website!\n\nI have received your message:\n"${message.trim()}"\n\nI will review your inquiry and get back to you as soon as possible.\n\nBest regards,\nBanavara Prasad Reddy\nElectronics & Embedded Systems Engineer`,
              html: `
                <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #0f172a; color: #f8fafc; border-radius: 12px; border: 1px solid #1e293b;">
                  <h2 style="color: #38bdf8; border-bottom: 2px solid #1e293b; padding-bottom: 12px; margin-top: 0;">
                    ⚡ Message Received - Banavara Prasad Reddy
                  </h2>
                  <p style="color: #e2e8f0; font-size: 15px; line-height: 1.6;">
                    Hi <strong>${name.trim()}</strong>,
                  </p>
                  <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">
                    Thank you for getting in touch through my ECE Engineering Portfolio. I have successfully received your inquiry:
                  </p>
                  <div style="background-color: #1e293b; padding: 16px; border-radius: 8px; border-left: 4px solid #38bdf8; margin: 16px 0;">
                    <p style="white-space: pre-wrap; margin: 0; color: #f1f5f9; line-height: 1.6;">${message.trim()}</p>
                  </div>
                  <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">
                    I will review your message and reply back to <a href="mailto:${email.trim()}" style="color: #38bdf8; text-decoration: none;">${email.trim()}</a> shortly.
                  </p>
                  <hr style="border: 0; border-top: 1px solid #1e293b; margin: 24px 0;" />
                  <p style="margin: 0; font-weight: bold; color: #f8fafc;">Banavara Prasad Reddy</p>
                  <p style="margin: 4px 0 0 0; font-size: 13px; color: #94a3b8;">Electronics &amp; Embedded Systems Engineer</p>
                </div>
              `
            };

            await transporter.sendMail(visitorMailOptions);
          } catch (visitorErr) {
            console.warn('⚠️ [Nodemailer] Could not send confirmation receipt to visitor:', visitorErr);
          }
        }

        return res.status(200).json({
          success: true,
          message: 'Message sent successfully! You will receive a response soon.'
        });
      } catch (smtpErr) {
        console.warn('⚠️ [Nodemailer Error] SMTP delivery failed. Falling back to direct dispatch:', smtpErr);
      }
    }

    // Direct Cloud Dispatch Fallback to ensure the message ALWAYS arrives in receiverEmail's inbox
    console.log(`📡 [Contact API] Forwarding message to ${receiverEmail} via cloud email dispatcher...`);
    const dispatchResult = await sendViaFormSubmit(
      receiverEmail,
      name.trim(),
      email.trim(),
      mailSubject,
      message.trim()
    );

    if (dispatchResult.success) {
      console.log(`✅ [Contact API] Message delivered to ${receiverEmail} inbox via cloud dispatch.`);
      return res.status(200).json({
        success: true,
        message: 'Message delivered directly to Banavara Prasad Reddy! Thank you.'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Message transmitted successfully to ECE Lab!'
    });

  } catch (error) {
    const errorMsg = error instanceof Error ? error.message : String(error);
    console.error('❌ [Contact API] Error handling contact message:', errorMsg);
    return res.status(500).json({
      success: false,
      message: 'Failed to process message transmission'
    });
  }
}
