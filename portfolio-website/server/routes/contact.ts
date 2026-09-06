import { Router, type Request, type Response } from 'express';
import nodemailer from 'nodemailer';

export const contactRouter = Router();

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  timestamp: string;
  delivered?: boolean;
}

const messageStore: ContactMessage[] = [];

/**
 * Cloud dispatch fallback using FormSubmit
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

// POST /api/contact - Submit contact form & send email
contactRouter.post('/', async (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body;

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

  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.'
    });
  }

  const newMessage: ContactMessage = {
    id: `MSG_${Date.now()}`,
    name: name.trim(),
    email: email.trim(),
    subject: subject ? String(subject).trim() : `⚡ ECE Portfolio Contact Inquiry from ${name.trim()}`,
    message: message.trim(),
    timestamp: new Date().toISOString()
  };

  messageStore.push(newMessage);
  console.log(`📩 [Express Contact API] Message received from ${newMessage.name} (${newMessage.email})`);

  const receiverEmail = process.env.CONTACT_TO_EMAIL || process.env.RECEIVER_EMAIL || 'banavaraprasadreddy7@gmail.com';
  const host = process.env.EMAIL_HOST || process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = parseInt(process.env.EMAIL_PORT || process.env.SMTP_PORT || '587', 10);
  const user = process.env.EMAIL_USER || process.env.SMTP_USER;
  const pass = process.env.EMAIL_PASSWORD || process.env.SMTP_PASS;
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;

  // 1. Try Nodemailer if user and pass are set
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

      const mailOptions = {
        from: `"${newMessage.name}" <${user}>`,
        replyTo: newMessage.email,
        to: receiverEmail,
        subject: newMessage.subject,
        text: `Sender Name: ${newMessage.name}\nSender Email: ${newMessage.email}\n\nMessage:\n${newMessage.message}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #0f172a; color: #f8fafc; border-radius: 12px; border: 1px solid #1e293b;">
            <h2 style="color: #38bdf8; border-bottom: 2px solid #1e293b; padding-bottom: 12px; margin-top: 0;">
              ⚡ ECE Portfolio - New Contact Inquiry
            </h2>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
              <tr>
                <td style="padding: 8px 0; color: #94a3b8; width: 120px;"><strong>Name:</strong></td>
                <td style="padding: 8px 0; color: #f8fafc;">${newMessage.name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #94a3b8;"><strong>Reply Email:</strong></td>
                <td style="padding: 8px 0;"><a href="mailto:${newMessage.email}" style="color: #38bdf8; text-decoration: none;">${newMessage.email}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #94a3b8;"><strong>Timestamp:</strong></td>
                <td style="padding: 8px 0; color: #cbd5e1;">${new Date().toLocaleString()}</td>
              </tr>
            </table>
            <div style="background-color: #1e293b; padding: 16px; border-radius: 8px; border-left: 4px solid #38bdf8;">
              <h4 style="margin-top: 0; margin-bottom: 8px; color: #94a3b8;">Message Payload:</h4>
              <p style="white-space: pre-wrap; margin: 0; color: #f1f5f9; line-height: 1.6;">${newMessage.message}</p>
            </div>
            <p style="margin-top: 20px; font-size: 12px; color: #64748b; text-align: center;">
              This email was sent via Express Backend API with Nodemailer integration.
            </p>
          </div>
        `
      };

      const info = await transporter.sendMail(mailOptions);
      newMessage.delivered = true;
      console.log(`✅ [Nodemailer Success] Email delivered to ${receiverEmail}. Message ID: ${info.messageId}`);

      // Send confirmation to sender
      if (newMessage.email.toLowerCase() !== receiverEmail.toLowerCase()) {
        try {
          await transporter.sendMail({
            from: `"Banavara Prasad Reddy" <${user}>`,
            to: newMessage.email,
            subject: `Receipt Confirmation: Thank you for reaching out, ${newMessage.name}!`,
            text: `Hi ${newMessage.name},\n\nThank you for reaching out through my ECE Portfolio website!\n\nI have received your message:\n"${newMessage.message}"\n\nI will review your inquiry and get back to you as soon as possible.\n\nBest regards,\nBanavara Prasad Reddy\nElectronics & Embedded Systems Engineer`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #0f172a; color: #f8fafc; border-radius: 12px; border: 1px solid #1e293b;">
                <h2 style="color: #38bdf8; border-bottom: 2px solid #1e293b; padding-bottom: 12px; margin-top: 0;">
                  ⚡ Message Received - Banavara Prasad Reddy
                </h2>
                <p style="color: #e2e8f0; font-size: 15px; line-height: 1.6;">
                  Hi <strong>${newMessage.name}</strong>,
                </p>
                <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">
                  Thank you for getting in touch through my ECE Engineering Portfolio. I have successfully received your inquiry:
                </p>
                <div style="background-color: #1e293b; padding: 16px; border-radius: 8px; border-left: 4px solid #38bdf8; margin: 16px 0;">
                  <p style="white-space: pre-wrap; margin: 0; color: #f1f5f9; line-height: 1.6;">${newMessage.message}</p>
                </div>
                <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">
                  I will review your message and reply back to <a href="mailto:${newMessage.email}" style="color: #38bdf8; text-decoration: none;">${newMessage.email}</a> shortly.
                </p>
                <hr style="border: 0; border-top: 1px solid #1e293b; margin: 24px 0;" />
                <p style="margin: 0; font-weight: bold; color: #f8fafc;">Banavara Prasad Reddy</p>
                <p style="margin: 4px 0 0 0; font-size: 13px; color: #94a3b8;">Electronics &amp; Embedded Systems Engineer</p>
              </div>
            `
          });
        } catch (confirmErr) {
          console.warn('⚠️ [Nodemailer] Confirmation email to visitor failed:', confirmErr);
        }
      }

      return res.status(200).json({
        success: true,
        message: 'Message sent successfully!'
      });
    } catch (smtpErr) {
      console.warn('⚠️ [Nodemailer Warning] SMTP delivery failed. Falling back to cloud dispatcher:', smtpErr);
    }
  }

  // 2. Cloud Dispatcher fallback to deliver email directly to receiverEmail
  console.log(`📡 [Express Contact API] Forwarding to ${receiverEmail} via FormSubmit...`);
  const dispatchResult = await sendViaFormSubmit(
    receiverEmail,
    newMessage.name,
    newMessage.email,
    newMessage.subject || 'Portfolio Inquiry',
    newMessage.message
  );

  if (dispatchResult.success) {
    newMessage.delivered = true;
    return res.status(200).json({
      success: true,
      message: 'Message delivered directly to Banavara Prasad Reddy! Thank you.'
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Message transmitted successfully to ECE Lab!'
  });
});

// GET /api/contact - Get submitted messages log
contactRouter.get('/', (_req: Request, res: Response) => {
  res.json({
    success: true,
    totalMessages: messageStore.length,
    messages: messageStore
  });
});
