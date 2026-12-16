'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { aboutParagraphs, highlights, person } from '@/content/profile';
import WordReveal from './ui/WordReveal';
import CountUp from './ui/CountUp';
import Reveal from './ui/Reveal';

export default function About() {
    const ref = useRef<HTMLElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.6'] });
    const lineScale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);
    const dotTop = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

    return (
        <section id="about" ref={ref} className="relative py-28 md:py-40">
            <div className="wrap grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Survey line with a benchmark that travels with the reader */}
                <div className="hidden lg:block lg:col-span-1 relative" aria-hidden="true">
                    <div className="absolute left-1/2 top-2 bottom-0 w-px bg-[var(--line)]" />
                    <motion.div className="absolute left-1/2 top-2 bottom-0 w-px bg-[var(--orange)] origin-top" style={{ scaleY: lineScale }} />
                    <motion.div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ top: dotTop }}>
                        <span className="block w-3.5 h-3.5 rounded-full bg-[var(--orange)] ring-8 ring-[var(--orange)]/15" />
                    </motion.div>
                </div>

                <div className="lg:col-span-11">
                    <p className="eyebrow mb-10">01 · About</p>
                    <WordReveal
                        text={person.summary}
                        className="text-[clamp(1.75rem,3.8vw,3.25rem)] leading-[1.12] tracking-[-0.035em] font-medium max-w-5xl"
                    />

                    <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 max-w-6xl">
                        {aboutParagraphs.map((p, i) => (
                            <Reveal key={i} delay={i * 0.1}>
                                <p className="font-mono text-[0.68rem] tracking-[0.16em] text-[var(--orange)] mb-3">0{i + 1}</p>
                                <p className="text-[var(--lead)] leading-relaxed">{p}</p>
                            </Reveal>
                        ))}
                    </div>

                    {/* Highlights on a measuring rule */}
                    <div className="mt-20 max-w-6xl">
                        <div className="relative h-4 border-t border-[var(--ink)]" aria-hidden="true">
                            <div
                                className="absolute inset-x-0 top-0 h-2"
                                style={{
                                    backgroundImage: 'repeating-linear-gradient(90deg, var(--ink) 0 1px, transparent 1px 12px)',
                                }}
                            />
                            <div
                                className="absolute inset-x-0 top-0 h-4"
                                style={{
                                    backgroundImage: 'repeating-linear-gradient(90deg, var(--ink) 0 1px, transparent 1px 120px)',
                                }}
                            />
                        </div>
                        <dl className="grid grid-cols-2 md:grid-cols-4 gap-y-10 pt-6">
                            {highlights.map((h, i) => (
                                <Reveal key={h.label} delay={i * 0.08} className="pr-6">
                                    <dt className="sr-only">{h.label}</dt>
                                    <dd>
                                        <CountUp value={h.value} className="block text-[clamp(2.4rem,5vw,3.75rem)] font-semibold tracking-[-0.05em] leading-none" />
                                        <span className="mt-3 block text-sm text-[var(--muted)] leading-snug max-w-[15rem]">{h.label}</span>
                                    </dd>
                                </Reveal>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </section>
    );
}
