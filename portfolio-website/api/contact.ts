import 'dotenv/config';
import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

type ContactRequest = IncomingMessage & { body?: unknown };

const rateWindow = 10 * 60 * 1000;
const attempts = new Map<string, { count: number; until: number }>();
const failedDelivery = 'The message could not be sent. Please try again later or use the email link.';

function withinLimit(key: string, limit: number) {
  const now = Date.now();
  for (const [address, entry] of attempts) {
    if (entry.until <= now) attempts.delete(address);
  }
  const entry = attempts.get(key);
  if (entry) return ++entry.count <= limit;
  if (attempts.size >= 2500) return false;
  attempts.set(key, { count: 1, until: now + rateWindow });
  return true;
}

export default async function contact(req: ContactRequest, res: ServerResponse) {
  const respond = (status: number, message: string) => {
    res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(JSON.stringify({ success: status === 200, message }));
  };

  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    return res.end();
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return respond(405, 'Method not allowed.');
  }

  let input = req.body;
  if (typeof input === 'string') {
    try { input = JSON.parse(input); } catch { return respond(400, 'Invalid message data.'); }
  }
  if (typeof input !== 'object' || input === null || Array.isArray(input)) return respond(400, 'Invalid message data.');
  const fields = input as Record<string, unknown>;
  const text = (key: string) => typeof fields[key] === 'string' ? fields[key].trim() : '';
  const name = text('name');
  const email = text('email');
  const subject = text('subject');
  const message = text('message');
  if (text('website')) return respond(400, 'Invalid message data.');
  if (!name || name.length > 90 || message.length < 10 || message.length > 5000 || subject.length > 140 || /[\r\n]/.test(name + subject)) {
    return respond(400, 'Enter your name and a message between 10 and 5,000 characters.');
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    return respond(400, 'Enter a valid email address.');
  }

  const user = (process.env.EMAIL_USER || process.env.SMTP_USER)?.trim();
  const pass = (process.env.EMAIL_PASSWORD || process.env.SMTP_PASS)?.trim();
  if (!user || !pass) return respond(503, failedDelivery);
  const forwarded = process.env.VERCEL === '1' ? req.headers['x-vercel-forwarded-for'] : undefined;
  const address = typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : req.socket.remoteAddress;
  if ((address && !withinLimit('ip:' + address, 18)) || !withinLimit('email:' + email.toLowerCase(), 4)) {
    res.setHeader('Retry-After', String(rateWindow / 1000));
    return respond(429, 'Too many messages. Please try again in a few minutes.');
  }

  const port = Number(process.env.EMAIL_PORT || process.env.SMTP_PORT || 587);
  const transport = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || process.env.SMTP_HOST || 'smtp.gmail.com',
    port,
    secure: process.env.SMTP_SECURE === 'true' || port === 465,
    auth: { user, pass },
    connectionTimeout: 7000,
    greetingTimeout: 7000,
    socketTimeout: 9000,
  });
  try {
    const receipt = await transport.sendMail({
      from: { name: 'Portfolio contact', address: user },
      to: process.env.CONTACT_TO_EMAIL || process.env.RECEIVER_EMAIL || 'banavaraprasadreddy7@gmail.com',
      replyTo: email,
      subject: subject || 'Portfolio inquiry from ' + name,
      text: 'From: ' + name + ' <' + email + '>\n\n' + message,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    if (receipt.accepted.length === 0) return respond(502, failedDelivery);
    return respond(200, 'Your message was sent.');
  } catch {
    return respond(502, failedDelivery);
  } finally {
    transport.close();
  }
}
