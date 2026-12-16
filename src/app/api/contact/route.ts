import { Resend } from 'resend';
import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export const runtime = 'nodejs';

const MAX_BODY_BYTES = 16 * 1024;
const MIN_FILL_MS = 3000; // humans take longer than 3s to fill the form
const LIMITS = { name: 100, email: 254, subject: 150, message: 5000 } as const;
const EMAIL_RE = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const CONTACT_TO = process.env.CONTACT_TO_EMAIL || 'nasiruddin320@gmail.com';
const CONTACT_FROM = process.env.CONTACT_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

function escapeHTML(str: string) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/** Remove control characters; single-line fields also lose line breaks. */
function clean(value: unknown, max: number, multiline = false): string | null {
    if (typeof value !== 'string') return null;
    const pattern = multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g;
    const out = value.replace(pattern, multiline ? '' : ' ').trim();
    if (!out || out.length > max) return null;
    return out;
}

function fail(error: string, status: number) {
    return NextResponse.json({ error }, { status });
}

function isSameOrigin(request: Request): boolean {
    const origin = request.headers.get('origin');
    if (!origin) return false;
    const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
    try {
        return new URL(origin).host === host;
    } catch {
        return false;
    }
}

async function verifyTurnstile(token: unknown, ip: string): Promise<boolean> {
    const secret = process.env.TURNSTILE_SECRET_KEY;
    if (!secret) return true; // Turnstile not configured
    if (typeof token !== 'string' || !token || token.length > 2048) return false;
    try {
        const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: new URLSearchParams({ secret, response: token, remoteip: ip }),
            signal: AbortSignal.timeout(5000),
        });
        const data = (await res.json()) as { success?: boolean };
        return data.success === true;
    } catch {
        return false;
    }
}

export async function POST(request: Request) {
    if (!isSameOrigin(request)) return fail('Forbidden', 403);

    if (!request.headers.get('content-type')?.toLowerCase().startsWith('application/json')) {
        return fail('Unsupported content type', 415);
    }

    const ip = getClientIp(request);
    if (!(await checkRateLimit(`contact:${ip}`))) {
        return fail('Too many requests, please try again later.', 429);
    }

    let body: Record<string, unknown>;
    try {
        const raw = await request.text();
        if (raw.length > MAX_BODY_BYTES) return fail('Message too large', 413);
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return fail('Invalid request', 400);
        body = parsed as Record<string, unknown>;
    } catch {
        return fail('Invalid request', 400);
    }

    // Spam traps: a hidden field humans leave empty, and a minimum fill time.
    // Reply as if it worked so bots get no signal.
    const startedAt = Number(body.startedAt);
    if ((typeof body.website === 'string' && body.website !== '') ||
        !Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
        return NextResponse.json({ success: true });
    }

    const name = clean(body.name, LIMITS.name);
    const email = clean(body.email, LIMITS.email);
    const subject = clean(body.subject, LIMITS.subject);
    const message = clean(body.message, LIMITS.message, true);

    if (!name) return fail('Please enter your name (up to 100 characters).', 400);
    if (!email || !EMAIL_RE.test(email)) return fail('Please enter a valid email address.', 400);
    if (!subject) return fail('Please enter a subject (up to 150 characters).', 400);
    if (!message) return fail('Please enter a message (up to 5000 characters).', 400);

    if (!(await verifyTurnstile(body.turnstileToken, ip))) {
        return fail('Verification failed. Please try again.', 400);
    }

    if (!resend) {
        console.error('Contact form: RESEND_API_KEY is not set');
        return fail('The message could not be sent. Please email me directly.', 503);
    }

    try {
        const { error } = await resend.emails.send({
            from: CONTACT_FROM,
            to: [CONTACT_TO],
            replyTo: email,
            subject: `Portfolio contact: ${subject}`,
            text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
            html: `
        <h2>New contact form message</h2>
        <p><strong>From:</strong> ${escapeHTML(name)}</p>
        <p><strong>Email:</strong> ${escapeHTML(email)}</p>
        <p><strong>Subject:</strong> ${escapeHTML(subject)}</p>
        <hr />
        <p>${escapeHTML(message).replace(/\n/g, '<br>')}</p>
      `,
        });
        if (error) {
            console.error('Contact form: Resend error', error.name);
            return fail('The message could not be sent. Please email me directly.', 502);
        }
        return NextResponse.json({ success: true });
    } catch (err) {
        console.error('Contact form: send failed', err instanceof Error ? err.name : 'unknown');
        return fail('The message could not be sent. Please email me directly.', 502);
    }
}
