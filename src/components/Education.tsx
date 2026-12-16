'use client';

import { motion } from 'framer-motion';
import { certifications, education } from '@/content/profile';
import Reveal from './ui/Reveal';

function Tick({ delay }: { delay: number }) {
    return (
        <svg viewBox="0 0 24 24" className="w-6 h-6 shrink-0" aria-hidden="true">
            <rect x={1.5} y={1.5} width={21} height={21} rx={4} fill="none" stroke="var(--ink)" strokeWidth={1.5} />
            <motion.path
                d="M6 12.5 L10.2 16.5 L18 7.5"
                fill="none"
                stroke="var(--orange)"
                strokeWidth={2.6}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.5, delay, ease: 'easeOut' }}
            />
        </svg>
    );
}

export default function Education() {
    return (
        <section id="credentials" className="py-28 md:py-40">
            <div className="wrap">
                <p className="eyebrow mb-6">06 · Credentials</p>
                <h2 className="h-section mb-16 md:mb-20">
                    Trained, tested, <span className="serif-accent">certified.</span>
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
                    <div className="lg:col-span-6">
                        <h3 className="font-mono text-[0.7rem] tracking-[0.16em] uppercase text-[var(--muted)] mb-6">Education</h3>
                        <div className="space-y-5">
                            {education.map((e, i) => (
                                <Reveal key={e.degree} delay={i * 0.1} className="card">
                                    <p className="font-mono text-xs text-[var(--orange)]">{e.period}</p>
                                    <p className="mt-3 text-2xl font-semibold tracking-[-0.03em] leading-tight">{e.degree}</p>
                                    <p className="mt-1 text-[var(--lead)]">{e.field}</p>
                                    <p className="mt-4 text-sm text-[var(--muted)]">{e.institution} · {e.location}</p>
                                    {e.note && (
                                        <p className="mt-4 inline-block font-mono text-[0.66rem] tracking-[0.14em] uppercase border border-[var(--line)] rounded-full px-3 py-1.5">
                                            {e.note}
                                        </p>
                                    )}
                                </Reveal>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-6">
                        <h3 className="font-mono text-[0.7rem] tracking-[0.16em] uppercase text-[var(--muted)] mb-6">Registration & site training</h3>
                        <div className="rounded-[1.25rem] border border-[var(--ink)] overflow-hidden">
                            <div className="flex items-center justify-between px-6 py-3 bg-[var(--ink)] text-[var(--on)] font-mono text-[0.66rem] tracking-[0.16em] uppercase">
                                <span>Checklist</span>
                                <span className="text-[var(--muted-dark)]">{certifications.length} items</span>
                            </div>
                            <ul>
                                {certifications.map((c, i) => (
                                    <li key={c} className="flex items-center gap-4 px-6 py-4 border-t border-[var(--line)] first:border-t-0 bg-[var(--sheet)]">
                                        <Tick delay={0.15 + i * 0.12} />
                                        <span className="font-medium">{c}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
