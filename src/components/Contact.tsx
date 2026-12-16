'use client';

import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import Linkedin from '@/components/icons/LinkedinIcon';
import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';
import * as gtag from '@/lib/gtag';
import { person } from '@/content/profile';
import Reveal from './ui/Reveal';

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type TurnstileApi = {
    render: (el: HTMLElement, opts: { sitekey: string; callback: (t: string) => void; 'expired-callback': () => void }) => string;
    reset: (id?: string) => void;
};

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });
    const [website, setWebsite] = useState(''); // honeypot, hidden from people
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMsg, setErrorMsg] = useState('');
    const [turnstileToken, setTurnstileToken] = useState('');
    const startedAt = useRef<number>(0);
    const widgetRef = useRef<HTMLDivElement>(null);
    const widgetId = useRef<string | undefined>(undefined);

    useEffect(() => {
        startedAt.current = Date.now();
    }, []);

    const renderTurnstile = () => {
        const ts = (window as unknown as { turnstile?: TurnstileApi }).turnstile;
        if (!TURNSTILE_SITE_KEY || !ts || !widgetRef.current || widgetId.current) return;
        widgetId.current = ts.render(widgetRef.current, {
            sitekey: TURNSTILE_SITE_KEY,
            callback: setTurnstileToken,
            'expired-callback': () => setTurnstileToken(''),
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMsg('');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...formData, website, startedAt: startedAt.current, turnstileToken }),
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', subject: '', message: '' });

                gtag.event({
                    action: 'contact_form_submit',
                    category: 'Contact',
                    label: 'Contact Form Submission',
                });

                setTimeout(() => setStatus('idle'), 6000);
            } else {
                const data = await response.json().catch(() => ({}));
                setErrorMsg(typeof data.error === 'string' ? data.error : '');
                setStatus('error');
            }
        } catch {
            setStatus('error');
        } finally {
            if (TURNSTILE_SITE_KEY) {
                (window as unknown as { turnstile?: TurnstileApi }).turnstile?.reset(widgetId.current);
                setTurnstileToken('');
            }
        }
    };

    const set = (k: keyof typeof formData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setFormData({ ...formData, [k]: e.target.value });

    const contacts = [
        { icon: Mail, label: 'Email', value: person.email, href: `mailto:${person.email}`, external: false },
        { icon: Linkedin, label: 'LinkedIn', value: person.linkedinLabel, href: person.linkedin, external: true },
        { icon: MapPin, label: 'Based in', value: person.location, href: undefined, external: false },
    ];

    return (
        <section id="contact" className="relative bg-[var(--ink)] text-[var(--on)] py-28 md:py-40 overflow-hidden">
            <div className="absolute inset-0 grid-paper-dark opacity-60 pointer-events-none" aria-hidden="true" />
            <div className="wrap relative grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12">
                <div className="lg:col-span-5">
                    <p className="eyebrow !text-[var(--muted-dark)] mb-6">08 · Contact</p>
                    <h2 className="display !text-[clamp(2.6rem,6vw,5.2rem)]">
                        Send me <br />an <span className="serif-accent">RFI.</span>
                    </h2>
                    <p className="mt-7 text-lg text-[var(--muted-dark)] leading-relaxed max-w-md">
                        Hiring for contract administration, project coordination or field QA/QC? Ask me anything about the role. I reply to every request.
                    </p>

                    <ul className="mt-12 border-t border-[var(--line-dark)]">
                        {contacts.map((c) => {
                            const inner = (
                                <>
                                    <c.icon className="w-5 h-5 text-[var(--orange)]" />
                                    <span className="font-mono text-[0.66rem] tracking-[0.16em] uppercase text-[var(--muted-dark)] w-20">{c.label}</span>
                                    <span className="text-lg">{c.value}</span>
                                    {c.href && <ArrowUpRight className="ml-auto w-4 h-4 opacity-0 -translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0" />}
                                </>
                            );
                            return (
                                <li key={c.label} className="border-b border-[var(--line-dark)]">
                                    {c.href ? (
                                        <a
                                            href={c.href}
                                            {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                            className="group flex items-center gap-4 py-5 hover:text-[var(--orange)] transition-colors"
                                        >
                                            {inner}
                                        </a>
                                    ) : (
                                        <div className="flex items-center gap-4 py-5">{inner}</div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <Reveal className="lg:col-span-7">
                    <form
                        onSubmit={handleSubmit}
                        className="relative rounded-[1.75rem] border border-[var(--line-dark)] bg-[var(--ink-2)]/80 backdrop-blur-sm p-7 md:p-10"
                    >
                        {/* Honeypot: hidden from people and screen readers */}
                        <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                            <label htmlFor="contact-website">Website</label>
                            <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                        </div>

                        <div className="flex items-center justify-between pb-6 mb-4 border-b border-[var(--line-dark)] font-mono text-[0.66rem] tracking-[0.16em] uppercase text-[var(--muted-dark)]">
                            <span>Request for information</span>
                            <span>RFI · {person.shortName}</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                            <div>
                                <label htmlFor="contact-name" className="field-label">From</label>
                                <input id="contact-name" name="name" type="text" required maxLength={100} autoComplete="name" value={formData.name} onChange={set('name')} className="field" placeholder="Your name" />
                            </div>
                            <div>
                                <label htmlFor="contact-email" className="field-label">Reply to</label>
                                <input id="contact-email" name="email" type="email" required maxLength={254} autoComplete="email" value={formData.email} onChange={set('email')} className="field" placeholder="you@company.com" />
                            </div>
                            <div className="md:col-span-2">
                                <label htmlFor="contact-subject" className="field-label">Subject</label>
                                <input id="contact-subject" name="subject" type="text" required maxLength={150} value={formData.subject} onChange={set('subject')} className="field" placeholder="Role or project" />
                            </div>
                            <div className="md:col-span-2">
                                <label htmlFor="contact-message" className="field-label">Question</label>
                                <textarea id="contact-message" name="message" required maxLength={5000} rows={5} value={formData.message} onChange={set('message')} className="field resize-none" placeholder="Tell me about the role or project..." />
                            </div>
                        </div>

                        {TURNSTILE_SITE_KEY && (
                            <>
                                <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="lazyOnload" onReady={renderTurnstile} />
                                <div ref={widgetRef} className="mt-6" />
                            </>
                        )}

                        <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-5 justify-between">
                            <div aria-live="polite" className="text-sm min-h-[1.5rem]">
                                {status === 'success' && <p className="text-[#9fd6a4]">Sent. Thank you, I will reply soon.</p>}
                                {status === 'error' && (
                                    <p className="text-[#ff9a7a]">{errorMsg || 'Message failed to send. Please try again or email me directly.'}</p>
                                )}
                            </div>
                            <button
                                type="submit"
                                disabled={status === 'loading' || (!!TURNSTILE_SITE_KEY && !turnstileToken)}
                                className="btn btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {status === 'loading' ? 'Sending…' : 'Issue RFI'} <ArrowUpRight className="w-4 h-4" />
                            </button>
                        </div>
                    </form>
                </Reveal>
            </div>
        </section>
    );
}
