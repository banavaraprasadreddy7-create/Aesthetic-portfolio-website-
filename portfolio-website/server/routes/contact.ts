import { Router, Request, Response } from 'express';

export const contactRouter = Router();

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  timestamp: string;
}

const messageStore: ContactMessage[] = [];

// POST /api/contact - Submit contact form
contactRouter.post('/', (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields: name, email, and message are required.'
    });
  }

  // Basic email pattern check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid email address format.'
    });
  }

  const newMessage: ContactMessage = {
    id: `MSG_${Date.now()}`,
    name,
    email,
    subject: subject || 'Portfolio Contact Inquiry',
    message,
    timestamp: new Date().toISOString()
  };

  messageStore.push(newMessage);
  console.log(`📩 [Backend Contact API] New message received from ${name} (${email}):`, newMessage);

  return res.status(201).json({
    success: true,
    message: 'Your message has been received successfully by the ECE Engineering team!',
    data: {
      messageId: newMessage.id,
      timestamp: newMessage.timestamp
    }
  });
});

// GET /api/contact - Get submitted messages log
contactRouter.get('/', (req: Request, res: Response) => {
  res.json({
    success: true,
    totalMessages: messageStore.length,
    messages: messageStore
  });
});
