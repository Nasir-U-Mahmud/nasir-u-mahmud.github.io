'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Asterisk } from 'lucide-react';
import { person } from '@/content/profile';

const navLinks = [
    { name: 'About', href: '/#about' },
    { name: 'Focus', href: '/#focus' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Experience', href: '/#experience' },
    { name: 'Credentials', href: '/#credentials' },
    { name: 'Contact', href: '/#contact' },
];

// The page is treated as a 2.4 km alignment; the readout shows the station.
const ALIGNMENT_M = 2400;

function formatStation(m: number) {
    const km = Math.floor(m / 1000);
    const rest = Math.floor(m % 1000).toString().padStart(3, '0');
    return `${km}+${rest}`;
}

export default function Navigation() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [station, setStation] = useState('0+000');
    const { scrollY, scrollYProgress } = useScroll();

    useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));
    useMotionValueEvent(scrollYProgress, 'change', (p) => setStation(formatStation(p * ALIGNMENT_M)));

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open]);

    return (
        <>
            <header
                className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${scrolled ? 'bg-[var(--paper)]/80 backdrop-blur-md border-b border-[var(--line)]' : 'border-b border-transparent'}`}
            >
                <nav aria-label="Main" className="wrap h-[var(--nav-h)] flex items-center justify-between gap-6">
                    <Link href="/#top" className="group flex items-center gap-3" aria-label={`${person.name}, home`}>
                        <span aria-hidden="true" className="relative grid place-items-center w-10 h-10 rounded-full bg-[var(--ink)] text-[var(--on)] font-semibold text-[0.68rem] tracking-tight overflow-hidden shrink-0">
                            <span className="transition-transform duration-500 group-hover:-translate-y-8">NUM</span>
                            <span className="absolute translate-y-8 transition-transform duration-500 group-hover:translate-y-0 text-[var(--orange)]">NUM</span>
                        </span>
                        <span className="leading-none">
                            <span className="block font-semibold tracking-tight text-[1.05rem]">{person.shortName}</span>
                            <span className="block font-mono text-[0.62rem] tracking-[0.16em] uppercase text-[var(--muted)] mt-1">Engineering Intern (EIT), PEO</span>
                        </span>
                    </Link>

                    {/* Chainage readout: where you are along the page */}
                    <div className="hidden md:flex items-center gap-3 font-mono text-[0.68rem] tracking-[0.16em] uppercase text-[var(--muted)]" aria-hidden="true">
                        <span>Sta</span>
                        <span className="tabular-nums text-[var(--ink)] min-w-[4.5ch]">{station}</span>
                        <span className="relative w-24 h-px bg-[var(--line)]">
                            <motion.span className="absolute inset-y-0 left-0 bg-[var(--orange)] origin-left w-full" style={{ scaleX: scrollYProgress }} />
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link href="/#contact" className="btn btn-primary hidden sm:inline-flex !py-3 !px-5">
                            Get in touch <Asterisk className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <button
                            type="button"
                            onClick={() => setOpen(true)}
                            aria-expanded={open}
                            aria-controls="site-menu"
                            className="grid place-items-center w-11 h-11 rounded-full border border-[var(--ink)]/80 hover:bg-[var(--ink)] hover:text-[var(--on)] transition-colors"
                        >
                            <span className="sr-only">Open menu</span>
                            <span aria-hidden="true" className="flex flex-col gap-[5px]">
                                <span className="block w-4 h-px bg-current" />
                                <span className="block w-4 h-px bg-current" />
                            </span>
                        </button>
                    </div>
                </nav>
            </header>

            <AnimatePresence>
                {open && (
                    <motion.div
                        id="site-menu"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Site menu"
                        className="fixed inset-0 z-[60] bg-[var(--ink)] text-[var(--on)] grid-paper-dark"
                        initial={{ clipPath: 'inset(0 0 100% 0)' }}
                        animate={{ clipPath: 'inset(0 0 0% 0)' }}
                        exit={{ clipPath: 'inset(0 0 100% 0)' }}
                        transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
                    >
                        <div className="wrap h-[var(--nav-h)] flex items-center justify-between">
                            <span className="font-mono text-[0.7rem] tracking-[0.18em] uppercase text-[var(--muted-dark)]">Index</span>
                            <button
                                type="button"
                                autoFocus
                                onClick={() => setOpen(false)}
                                className="grid place-items-center w-11 h-11 rounded-full border border-[var(--on)]/40 hover:bg-[var(--orange)] hover:border-[var(--orange)] transition-colors"
                            >
                                <span className="sr-only">Close menu</span>
                                <span aria-hidden="true" className="text-xl leading-none">×</span>
                            </button>
                        </div>
                        <ul className="wrap mt-[6vh] space-y-1">
                            {navLinks.map((link, i) => (
                                <motion.li
                                    key={link.name}
                                    initial={{ opacity: 0, y: 40 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.25 + i * 0.06, duration: 0.6, ease: [0.2, 0.7, 0.2, 1] }}
                                    className="border-b border-[var(--line-dark)]"
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setOpen(false)}
                                        className="group flex items-baseline justify-between gap-6 py-3 md:py-4"
                                    >
                                        <span className="flex items-baseline gap-5">
                                            <span className="font-mono text-xs text-[var(--muted-dark)]">0{i + 1}</span>
                                            <span className="text-[clamp(2.2rem,6vw,4.6rem)] font-semibold tracking-[-0.04em] leading-none transition-colors group-hover:text-[var(--orange)]">
                                                {link.name}
                                            </span>
                                        </span>
                                        <ArrowUpRight className="w-7 h-7 opacity-0 -translate-x-3 transition-all group-hover:opacity-100 group-hover:translate-x-0 text-[var(--orange)]" />
                                    </Link>
                                </motion.li>
                            ))}
                        </ul>
                        <div className="wrap absolute bottom-8 inset-x-0 flex flex-wrap justify-between gap-4 font-mono text-[0.7rem] tracking-[0.14em] uppercase text-[var(--muted-dark)]">
                            <a href={`mailto:${person.email}`} className="hover:text-[var(--orange)]">{person.email}</a>
                            <span>{person.location}</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
