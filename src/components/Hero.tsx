'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { event } from '@/lib/gtag';
import { person } from '@/content/profile';
import PavingStrip from './PavingStrip';

const ease = [0.2, 0.7, 0.2, 1] as const;

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
    return (
        <span className="block overflow-hidden pb-[0.08em]">
            <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1, delay, ease }}
            >
                {children}
            </motion.span>
        </span>
    );
}

export default function Hero() {
    const reduce = useReducedMotion();
    const { scrollY } = useScroll();
    const imgY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -60]);

    return (
        <section id="top" className="relative min-h-[100svh] flex flex-col pt-[var(--nav-h)] overflow-hidden grid-paper">
            {/* soft fade over the grid */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,transparent_0%,var(--paper)_75%)]" />

            <div className="wrap relative flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center py-8 md:py-6">
                <div className="lg:col-span-7">
                    <motion.p
                        className="eyebrow mb-7"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        {person.headline} · {person.location}
                    </motion.p>

                    <h1 className="display">
                        <Line delay={0.15}>Built to spec.</Line>
                        <Line delay={0.3}>
                            Checked on <span className="serif-accent text-[1.08em]">site.</span>
                        </Line>
                    </h1>

                    <motion.p
                        className="mt-7 max-w-xl text-lg md:text-xl text-[var(--lead)] leading-relaxed"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6, ease }}
                    >
                        I inspect, measure and document infrastructure work across the GTA, and I bring contract administration experience from a <strong className="font-semibold text-[var(--ink)]">$163M metro project</strong> to every site.
                    </motion.p>

                    <motion.div
                        className="mt-9 flex flex-wrap items-center gap-3"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.75, ease }}
                    >
                        <a
                            href="#contact"
                            onClick={() => event({ action: 'click_contact_hero', category: 'Hero', label: 'Contact Me Click' })}
                            className="btn btn-primary"
                        >
                            Start a conversation <ArrowUpRight className="w-4 h-4" />
                        </a>
                        <a
                            href="#projects"
                            onClick={() => event({ action: 'click_projects_hero', category: 'Hero', label: 'See Work Click' })}
                            className="btn btn-ghost"
                        >
                            See the work
                        </a>
                    </motion.div>

                    <motion.p
                        className="mt-7 font-mono text-[0.68rem] tracking-[0.16em] uppercase text-[var(--muted)]"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                    >
                        M.Eng, Civil Engineering · University of Windsor
                    </motion.p>
                </div>

                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                    <motion.figure
                        className="relative w-[min(100%,330px)] xl:w-[min(100%,360px)]"
                        style={{ y: imgY }}
                        initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
                        animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0)' }}
                        transition={{ duration: 1.2, delay: 0.25, ease }}
                    >
                        <div className="crop-marks">
                            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-[var(--paper-3)]">
                                <Image
                                    src="/profile_v2.png"
                                    alt={`Portrait of ${person.name}`}
                                    fill
                                    priority
                                    sizes="(max-width: 1024px) 80vw, 380px"
                                    className="object-cover grayscale contrast-[1.05] transition-[filter] duration-700 hover:grayscale-0"
                                />
                            </div>
                        </div>
                        <figcaption className="mt-5 flex items-center justify-between font-mono text-[0.64rem] tracking-[0.16em] uppercase text-[var(--muted)]">
                            <span>Fig. 01 — Nasir Uddin Mahmud</span>
                            <span className="flex items-center gap-2">
                                <span className="relative inline-block w-10 h-px bg-[var(--muted)] before:absolute before:-top-1 before:left-0 before:h-2 before:w-px before:bg-[var(--muted)] after:absolute after:-top-1 after:right-0 after:h-2 after:w-px after:bg-[var(--muted)]" />
                                Scale 1:1
                            </span>
                        </figcaption>
                    </motion.figure>
                </div>
            </div>

            <div className="relative">
                <PavingStrip />
            </div>
        </section>
    );
}
