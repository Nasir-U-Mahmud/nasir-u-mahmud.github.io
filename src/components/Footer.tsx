'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUp } from 'lucide-react';
import { event } from '@/lib/gtag';
import { person } from '@/content/profile';

const links = [
    { name: 'About', href: '/#about' },
    { name: 'Focus', href: '/#focus' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Experience', href: '/#experience' },
    { name: 'Contact', href: '/#contact' },
];

export default function Footer() {
    return (
        <footer className="bg-[var(--ink)] text-[var(--on)] border-t border-[var(--line-dark)] overflow-hidden">
            <div className="wrap pt-16 pb-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[var(--line-dark)]">
                    <p className="md:col-span-5 text-[var(--muted-dark)] leading-relaxed max-w-sm">
                        {person.headline}. Field QA/QC and contract administration on Ontario infrastructure.
                    </p>
                    <nav aria-label="Footer" className="md:col-span-4">
                        <ul className="grid grid-cols-2 gap-y-3 font-mono text-[0.72rem] tracking-[0.14em] uppercase">
                            {links.map((l) => (
                                <li key={l.name}>
                                    <Link href={l.href} className="text-[var(--muted-dark)] hover:text-[var(--orange)] transition-colors">{l.name}</Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <div className="md:col-span-3 flex flex-col gap-3 font-mono text-[0.72rem] tracking-[0.14em] uppercase">
                        <a
                            href={person.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => event({ action: 'click_social_footer', category: 'Footer', label: 'LinkedIn' })}
                            className="hover:text-[var(--orange)] transition-colors"
                        >
                            LinkedIn ↗
                        </a>
                        <a
                            href={`mailto:${person.email}`}
                            onClick={() => event({ action: 'click_email_footer', category: 'Footer', label: 'Email' })}
                            className="hover:text-[var(--orange)] transition-colors normal-case tracking-normal text-sm"
                        >
                            {person.email}
                        </a>
                    </div>
                </div>

                {/* Wordmark rises out of the ground line */}
                <div className="relative overflow-hidden pt-6" aria-hidden="true">
                    <motion.p
                        initial={{ y: '60%' }}
                        whileInView={{ y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
                        className="font-semibold tracking-[-0.06em] leading-[0.8] text-[clamp(2.1rem,8.4vw,7.8rem)] whitespace-nowrap"
                    >
                        Nasir Uddin Mahmud<span className="text-[var(--orange)]">.</span>
                    </motion.p>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 font-mono text-[0.66rem] tracking-[0.14em] uppercase text-[var(--muted-dark)]">
                    <p>© {new Date().getFullYear()} {person.name}</p>
                    <p>Built to spec in Ontario</p>
                    <a href="#top" className="inline-flex items-center gap-2 hover:text-[var(--orange)]">
                        Back to top <ArrowUp className="w-3.5 h-3.5" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
