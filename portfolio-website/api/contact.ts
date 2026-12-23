import 'dotenv/config';
import { createHash } from 'node:crypto';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { getCACertificates } from 'node:tls';
import nodemailer from 'nodemailer';
import { contactPurposes } from '../src/data/contact.ts';

type ContactRequest = IncomingMessage & { body?: unknown };
type Enquiry = { name: string; email: string; subject: string; purpose: string; message: string };

const rateWindow = 10 * 60 * 1000;
const attempts = new Map<string, { count: number; until: number }>();
const submissions = new Map<string, { delivery: Promise<boolean>; until: number }>();
const failedDelivery = 'The message could not be sent. Please try again later or use the email link.';
const emailAddress = /^[a-z0-9!#$%&'*+/=?^_`{|}~.-]+@(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;
const smtpCAs = process.platform === 'win32'
  ? [...new Set([...getCACertificates('default'), ...getCACertificates('system')])]
  : undefined;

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

async function sendEnquiry(enquiry: Enquiry, user: string, pass: string) {
  const { name, email, subject, purpose, message } = enquiry;
  const host = (process.env.EMAIL_HOST || process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const port = Number(process.env.EMAIL_PORT || process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const transport = nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: !secure,
    tls: { ca: smtpCAs },
    auth: { user, pass: host.toLowerCase() === 'smtp.gmail.com' ? pass.replace(/\s/g, '') : pass },
    dnsTimeout: 7000,
    connectionTimeout: 7000,
    greetingTimeout: 7000,
    socketTimeout: 9000,
  });
  try {
    const receipt = await transport.sendMail({
      from: { name: 'Portfolio contact', address: user },
      to: process.env.CONTACT_TO_EMAIL || process.env.RECEIVER_EMAIL || 'banavaraprasadreddy7@gmail.com',
      replyTo: { name, address: email },
      subject: 'New Portfolio Enquiry - ' + purpose,
      text: [
        'Sender Name: ' + name,
        'Sender Email: ' + email,
        'Subject: ' + subject,
        'Purpose of Contact: ' + purpose,
        'Submission Date and Time (UTC): ' + new Date().toISOString(),
        '',
        'Message:',
        message,
      ].join('\n'),
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    return receipt.accepted.length > 0;
  } catch (error) {
    const smtpError = error as { code?: string; responseCode?: number };
    console.error('Portfolio contact SMTP failure', smtpError.code, smtpError.responseCode);
    return false;
  } finally {
    transport.close();
  }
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
  const purpose = text('purpose');
  const message = text('message');
  if (text('website')) return respond(400, 'Invalid message data.');
  if (!name || name.length > 90 || /\p{Cc}/u.test(name)) {
    return respond(400, 'Enter a name of up to 90 characters.');
  }
  const localPart = email.split('@')[0];
  if (email.length > 254 || !emailAddress.test(email) || localPart.length > 64 || /(^\.|\.\.|\.$)/.test(localPart)) {
    return respond(400, 'Enter a valid email address.');
  }
  if (!subject || subject.length > 140 || /\p{Cc}/u.test(subject)) {
    return respond(400, 'Enter a subject of up to 140 characters.');
  }
  if (!contactPurposes.some((option) => option === purpose)) return respond(400, 'Select a purpose of contact.');
  if (message.length < 10 || message.length > 5000) return respond(400, 'Enter a message between 10 and 5,000 characters.');

  const user = (process.env.EMAIL_USER || process.env.SMTP_USER)?.trim();
  const pass = (process.env.EMAIL_PASSWORD || process.env.SMTP_PASS)?.trim();
  if (!user || !pass) return respond(503, failedDelivery);
  const forwarded = process.env.VERCEL === '1' ? req.headers['x-vercel-forwarded-for'] : undefined;
  const address = typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : req.socket.remoteAddress;
  const rateLimited = () => {
    res.setHeader('Retry-After', String(rateWindow / 1000));
    return respond(429, 'Too many messages. Please try again in a few minutes.');
  };
  if (address && !withinLimit('ip:' + address, 18)) return rateLimited();

  const now = Date.now();
  for (const [key, entry] of submissions) {
    if (entry.until <= now) submissions.delete(key);
  }
  const enquiry = { name, email, subject, purpose, message };
  const key = createHash('sha256').update(JSON.stringify(enquiry)).digest('hex');
  let submission = submissions.get(key);
  if (!submission) {
    if (submissions.size >= 2500 || !withinLimit('email:' + email.toLowerCase(), 4)) return rateLimited();
    submission = { delivery: sendEnquiry(enquiry, user, pass), until: now + rateWindow };
    submissions.set(key, submission);
  }
  if (!(await submission.delivery)) {
    if (submissions.get(key) === submission) submissions.delete(key);
    return respond(502, failedDelivery);
  }
  return respond(200, 'Your message was sent.');
}
