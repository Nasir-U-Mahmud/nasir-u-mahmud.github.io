import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

// Rate limiting map
const rateLimit = new Map<string, { count: number; timestamp: number }>();

function checkRateLimit(ip: string): boolean {
    const now = Date.now();
    const windowMs = 15 * 60 * 1000; // 15 minutes
    const maxRequests = 5;

    const record = rateLimit.get(ip);

    if (!record || now - record.timestamp > windowMs) {
        rateLimit.set(ip, { count: 1, timestamp: now });
        return true;
    }

    if (record.count >= maxRequests) {
        return false;
    }

    record.count += 1;
    return true;
}

function escapeHTML(str: string) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, email, subject, message } = body;

        // Rate Limiting
        const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
        if (!checkRateLimit(ip)) {
            return NextResponse.json(
                { error: 'Too many requests, please try again later.' },
                { status: 429 }
            );
        }

        // Validation
        if (!name || typeof name !== 'string' || name.length > 100) {
            return NextResponse.json({ error: 'Invalid or missing name' }, { status: 400 });
        }
        if (!email || typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json({ error: 'Invalid or missing email' }, { status: 400 });
        }
        if (!subject || typeof subject !== 'string' || subject.length > 200) {
            return NextResponse.json({ error: 'Invalid or missing subject' }, { status: 400 });
        }
        if (!message || typeof message !== 'string' || message.length > 5000) {
            return NextResponse.json({ error: 'Invalid or missing message' }, { status: 400 });
        }

        // Sanitize for HTML email body
        const safeName = escapeHTML(name);
        const safeSubject = escapeHTML(subject);
        const safeMessage = escapeHTML(message).replace(/\n/g, '<br>');

        // Check if Resend is configured
        if (!resend) {
            return NextResponse.json(
                { error: 'Email service not configured. Please set RESEND_API_KEY environment variable.' },
                { status: 500 }
            );
        }

        // Send email using Resend
        const data = await resend.emails.send({
            from: 'Portfolio Contact <onboarding@resend.dev>',
            to: ['nasiruddin320@gmail.com'],
            replyTo: email,
            subject: `Portfolio Contact: ${safeSubject}`,
            html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>From:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
        });

        return NextResponse.json({ success: true, data });
    } catch (error) {
        console.error('Contact form error:', error);
        return NextResponse.json(
            { error: 'Failed to send message' },
            { status: 500 }
        );
    }
}
