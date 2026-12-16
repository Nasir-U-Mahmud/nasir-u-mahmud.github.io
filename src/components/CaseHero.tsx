'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import PavingStrip from './PavingStrip';
import CountUp from './ui/CountUp';

type Variant = 'guideway' | 'pavement' | 'rebar';

type Props = {
    variant: Variant;
    eyebrow: string;
    title: string;
    accent: string;
    intro: string;
    stats: { value: string; label: string }[];
    tag: string;
};

const ease = [0.2, 0.7, 0.2, 1] as const;

function Draw({ d, delay = 0, width = 1.6, color = 'var(--on)', dash }: { d: string; delay?: number; width?: number; color?: string; dash?: string }) {
    return (
        <motion.path
            d={d}
            fill="none"
            stroke={color}
            strokeWidth={width}
            strokeDasharray={dash}
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, delay, ease }}
        />
    );
}

/** Elevation of an elevated metro guideway: deck, piers, pile caps and piles. */
function Guideway() {
    const piers = [90, 250, 410, 570];
    return (
        <svg viewBox="0 0 660 320" className="w-full h-auto" aria-hidden="true">
            <Draw d="M10 70 H650" width={3} />
            <Draw d="M10 92 H650" width={1.5} delay={0.2} />
            <Draw d="M10 70 V92 M650 70 V92" delay={0.3} />
            {piers.map((x, i) => (
                <g key={x}>
                    <Draw d={`M${x - 36} 92 H${x + 36} L${x + 18} 116 H${x - 18} Z`} delay={0.4 + i * 0.12} />
                    <Draw d={`M${x - 12} 116 V218 M${x + 12} 116 V218`} delay={0.55 + i * 0.12} width={2} />
                    <Draw d={`M${x - 40} 218 H${x + 40} V240 H${x - 40} Z`} delay={0.7 + i * 0.12} />
                    <Draw d={`M${x - 26} 240 V306 M${x} 240 V306 M${x + 26} 240 V306`} delay={0.85 + i * 0.12} color="var(--orange)" dash="6 5" />
                </g>
            ))}
            <Draw d="M0 228 H660" color="var(--muted-dark)" width={1} dash="2 6" delay={1} />
            <motion.text x={14} y={58} fill="var(--muted-dark)" fontSize={11} fontFamily="var(--font-jetbrains), monospace" letterSpacing="2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}>
                ELEVATED GUIDEWAY · CP-05
            </motion.text>
            <motion.text x={14} y={222} fill="var(--muted-dark)" fontSize={10} fontFamily="var(--font-jetbrains), monospace" letterSpacing="2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
                GL
            </motion.text>
        </svg>
    );
}

/** A beam rebar cage: longitudinal bars, then stirrups placed one by one. */
function RebarCage() {
    const stirrups = Array.from({ length: 13 }, (_, i) => 60 + i * 44);
    return (
        <svg viewBox="0 0 660 320" className="w-full h-auto" aria-hidden="true">
            <Draw d="M40 90 H620" width={3.5} color="var(--orange)" />
            <Draw d="M40 110 H620" width={3.5} color="var(--orange)" delay={0.1} />
            <Draw d="M40 210 H620" width={3.5} color="var(--orange)" delay={0.2} />
            <Draw d="M40 230 H620" width={3.5} color="var(--orange)" delay={0.3} />
            {stirrups.map((x, i) => (
                <Draw key={x} d={`M${x} 82 H${x + 16} V238 H${x} Z M${x + 16} 82 l-10 12`} delay={0.6 + i * 0.07} width={1.6} />
            ))}
            <Draw d="M40 270 H620 M40 262 V278 M620 262 V278" color="var(--muted-dark)" width={1} delay={1.5} />
            <motion.text x={330} y={296} textAnchor="middle" fill="var(--muted-dark)" fontSize={11} fontFamily="var(--font-jetbrains), monospace" letterSpacing="2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.9 }}>
                BARS · STIRRUPS · LAPS · COVER PER DRAWINGS
            </motion.text>
            <motion.text x={40} y={60} fill="var(--muted-dark)" fontSize={11} fontFamily="var(--font-jetbrains), monospace" letterSpacing="2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
                TYPICAL BEAM CAGE · ELEVATION
            </motion.text>
        </svg>
    );
}

export default function CaseHero({ variant, eyebrow, title, accent, intro, stats, tag }: Props) {
    return (
        <>
            <div className="sticky top-0 z-50 bg-[var(--paper)]/85 backdrop-blur-md border-b border-[var(--line)]">
                <div className="wrap h-[var(--nav-h)] flex items-center justify-between gap-4">
                    <Link href="/#projects" className="group inline-flex items-center gap-3 font-mono text-[0.7rem] tracking-[0.16em] uppercase hover:text-[var(--orange)] transition-colors">
                        <span className="grid place-items-center w-9 h-9 rounded-full border border-[var(--ink)] group-hover:border-[var(--orange)] transition-colors">
                            <ArrowLeft className="w-4 h-4" />
                        </span>
                        All projects
                    </Link>
                    <span className="hidden sm:inline font-mono text-[0.66rem] tracking-[0.16em] uppercase text-[var(--muted)] border border-[var(--line)] rounded-full px-3 py-1.5">{tag}</span>
                </div>
            </div>

            <section className="relative bg-[var(--ink)] text-[var(--on)] overflow-hidden">
                <div className="absolute inset-0 grid-paper-dark opacity-70 pointer-events-none" aria-hidden="true" />
                <div className="wrap relative pt-16 md:pt-24 pb-14 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    <div className="lg:col-span-6">
                        <motion.p className="eyebrow !text-[var(--muted-dark)] mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            {eyebrow}
                        </motion.p>
                        <h1 className="text-[clamp(2.4rem,5.6vw,4.8rem)] font-semibold tracking-[-0.045em] leading-[0.98]">
                            <span className="block overflow-hidden">
                                <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, ease }}>
                                    {title}
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden pb-[0.1em]">
                                <motion.span className="block serif-accent" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.12, ease }}>
                                    {accent}
                                </motion.span>
                            </span>
                        </h1>
                        <motion.p
                            className="mt-7 text-lg text-[var(--muted-dark)] leading-relaxed max-w-xl"
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8, ease }}
                        >
                            {intro}
                        </motion.p>
                    </div>
                    <div className="lg:col-span-6">
                        {variant === 'guideway' && <Guideway />}
                        {variant === 'rebar' && <RebarCage />}
                        {variant === 'pavement' && (
                            <div className="rounded-2xl bg-[var(--paper)] p-4 pt-10 crop-marks">
                                <PavingStrip />
                            </div>
                        )}
                    </div>
                </div>

                <div className="wrap relative pb-16 md:pb-20">
                    <dl className="grid grid-cols-2 md:grid-cols-4 border-t border-[var(--line-dark)]">
                        {stats.map((s, i) => (
                            <motion.div
                                key={s.label}
                                className="pt-6 pr-4 md:border-l md:first:border-l-0 border-[var(--line-dark)] md:pl-6 md:first:pl-0"
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 + i * 0.08, duration: 0.7, ease }}
                            >
                                <dt className="sr-only">{s.label}</dt>
                                <dd>
                                    <CountUp value={s.value} className="block text-[clamp(2rem,4vw,3.25rem)] font-semibold tracking-[-0.05em] leading-none text-[var(--on)]" />
                                    <span className="mt-2 block font-mono text-[0.66rem] tracking-[0.14em] uppercase text-[var(--muted-dark)]">{s.label}</span>
                                </dd>
                            </motion.div>
                        ))}
                    </dl>
                </div>
            </section>
        </>
    );
}
