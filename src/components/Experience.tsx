'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { experiences } from '@/content/profile';
import Reveal from './ui/Reveal';

// Each role is a station along the alignment, most recent first.
const stations = ['2+400', '1+600', '0+000'];

export default function Experience() {
    const ref = useRef<HTMLOListElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.75', 'end 0.6'] });
    const scaleY = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);

    return (
        <section id="experience" className="py-28 md:py-40 bg-[var(--paper-2)]">
            <div className="wrap">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 md:mb-24">
                    <div className="lg:col-span-8">
                        <p className="eyebrow mb-6">05 · Experience</p>
                        <h2 className="h-section">
                            The <span className="serif-accent">alignment</span> so far.
                        </h2>
                    </div>
                    <p className="lg:col-span-4 lg:pt-16 text-[var(--lead)] leading-relaxed">
                        Inspection, detailing and contract administration across Canada and Bangladesh, with each role a station along the way.
                    </p>
                </div>

                <ol ref={ref} className="relative">
                    {/* centreline */}
                    <div className="absolute left-[7px] md:left-[calc(25%+7px)] top-0 bottom-0 w-px bg-[var(--ink)]/15" aria-hidden="true" />
                    <motion.div
                        className="absolute left-[7px] md:left-[calc(25%+7px)] top-0 bottom-0 w-[2px] -ml-[0.5px] bg-[var(--orange)] origin-top"
                        style={{ scaleY }}
                        aria-hidden="true"
                    />

                    {experiences.map((exp, i) => (
                        <li key={exp.company} className="relative grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-10 pb-16 last:pb-0">
                            {/* station meta */}
                            <div className="pl-10 md:pl-0 md:text-right md:pr-12">
                                <p className="font-mono text-[0.7rem] tracking-[0.16em] uppercase text-[var(--orange)]">Sta {stations[i] ?? '0+000'}</p>
                                <p className="mt-2 font-mono text-sm text-[var(--ink)]">{exp.period}</p>
                                <p className="mt-1 text-sm text-[var(--muted)]">{exp.location}</p>
                            </div>

                            {/* marker */}
                            <motion.span
                                className="absolute left-0 md:left-[25%] top-1 w-[15px] h-[15px] rounded-full bg-[var(--paper-2)] border-2 border-[var(--orange)]"
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true, margin: '0px 0px -30% 0px' }}
                                transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                                aria-hidden="true"
                            />

                            <Reveal className="md:col-span-3 pl-10 md:pl-8">
                                <h3 className="text-[clamp(1.6rem,3vw,2.4rem)] font-semibold tracking-[-0.035em] leading-tight">{exp.role}</h3>
                                <p className="mt-2 serif-accent text-xl">{exp.company}</p>
                                <ul className="mt-6 grid gap-3 max-w-3xl">
                                    {exp.achievements.map((a) => (
                                        <li key={a} className="flex gap-4 text-[var(--lead)] leading-relaxed">
                                            <span className="mt-[0.7em] w-3 h-px bg-[var(--ink)] shrink-0" aria-hidden="true" />
                                            {a}
                                        </li>
                                    ))}
                                </ul>
                            </Reveal>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
