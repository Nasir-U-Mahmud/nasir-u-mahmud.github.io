'use client';

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { useRef, useState } from 'react';
import { layerSteps } from '@/content/profile';

const ease = [0.2, 0.7, 0.2, 1] as const;
const mono = 'var(--font-jetbrains), monospace';

function Build({ show, children, from = -30, delay = 0 }: { show: boolean; children: React.ReactNode; from?: number; delay?: number }) {
    return (
        <motion.g
            initial={false}
            animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: from }}
            transition={{ duration: 0.7, ease, delay: show ? delay : 0 }}
        >
            {children}
        </motion.g>
    );
}

function CrossSection({ step }: { step: number }) {
    return (
        <svg viewBox="0 0 600 430" className="w-full h-auto" role="img" aria-label={`Road cross-section, built up to: ${layerSteps[step].layer}`}>
            {/* ground line + grid ticks */}
            <line x1={0} y1={410} x2={600} y2={410} stroke="var(--line-dark)" />
            {Array.from({ length: 13 }).map((_, i) => (
                <line key={i} x1={i * 50} x2={i * 50} y1={404} y2={416} stroke="var(--line-dark)" />
            ))}

            {/* 1. Subgrade + sub-drain with geotextile wrap */}
            <Build show={step >= 0}>
                <rect x={0} y={300} width={600} height={108} fill="var(--soil)" />
                <circle cx={120} cy={338} r={20} fill="none" stroke="#f3ede1" strokeWidth={2} strokeDasharray="5 4" />
                <circle cx={120} cy={338} r={13} fill="#2e2a24" stroke="#f3ede1" strokeWidth={2} />
                <text x={150} y={334} fill="#f3ede1" fontSize={11} fontFamily={mono} letterSpacing="1.5">SUB-DRAIN</text>
                <text x={150} y={350} fill="#f3ede1" opacity={0.7} fontSize={10} fontFamily={mono} letterSpacing="1.5">GEOTEXTILE ALL ROUND</text>
                <text x={588} y={392} textAnchor="end" fill="#f3ede1" opacity={0.7} fontSize={10} fontFamily={mono} letterSpacing="2">SUBGRADE</text>
            </Build>

            {/* 2. Granular B and A, with a nuclear density gauge */}
            <Build show={step >= 1}>
                <rect x={0} y={236} width={600} height={64} fill="var(--granular-b)" />
                <text x={12} y={272} fill="#2e2a24" opacity={0.75} fontSize={10} fontFamily={mono} letterSpacing="2">GRANULAR B</text>
            </Build>
            <Build show={step >= 1} delay={0.15}>
                <rect x={0} y={196} width={600} height={40} fill="var(--granular-a)" />
                <text x={12} y={220} fill="#2e2a24" opacity={0.75} fontSize={10} fontFamily={mono} letterSpacing="2">GRANULAR A</text>
            </Build>
            <AnimatePresence>
                {step === 1 && (
                    <motion.g
                        key="gauge"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5, ease }}
                    >
                        <rect x={232} y={164} width={70} height={32} rx={4} fill="var(--orange)" />
                        <rect x={240} y={172} width={30} height={12} rx={2} fill="#171614" />
                        <line x1={292} y1={196} x2={292} y2={252} stroke="#f3ede1" strokeWidth={3} />
                        <text x={314} y={176} fill="#f3ede1" fontSize={11} fontFamily={mono} letterSpacing="1.5">IN-PLACE DENSITY</text>
                        <text x={314} y={192} fill="var(--muted-dark)" fontSize={11} fontFamily={mono} letterSpacing="1.5">VS. TARGET COMPACTION</text>
                    </motion.g>
                )}
            </AnimatePresence>

            {/* 3. Concrete: curb and catch basin */}
            <Build show={step >= 2}>
                <path d="M470 140 H560 V408 H520 V196 H470 Z" fill="#cfc8bb" />
                <rect x={392} y={176} width={64} height={196} fill="#cfc8bb" />
                <rect x={404} y={188} width={40} height={170} fill="#3a3631" />
                <rect x={388} y={168} width={72} height={8} fill="#171614" />
                {Array.from({ length: 6 }).map((_, i) => (
                    <line key={i} x1={394 + i * 12} x2={394 + i * 12} y1={168} y2={176} stroke="#a39b8c" />
                ))}
                <text x={566} y={132} textAnchor="end" fill="var(--muted-dark)" fontSize={10} fontFamily={mono} letterSpacing="2">CURB</text>
                <text x={424} y={160} textAnchor="middle" fill="var(--muted-dark)" fontSize={10} fontFamily={mono} letterSpacing="2">CATCH BASIN</text>
            </Build>

            {/* 4. Asphalt: binder + surface, with the thickness back-calculation */}
            <Build show={step >= 3}>
                <rect x={0} y={176} width={388} height={20} fill="#3a3631" />
                <rect x={460} y={176} width={10} height={20} fill="#3a3631" />
            </Build>
            <Build show={step >= 3} delay={0.15}>
                <rect x={0} y={156} width={388} height={20} fill="var(--asphalt)" />
                <rect x={460} y={156} width={10} height={20} fill="var(--asphalt)" />
                <line x1={0} y1={156} x2={388} y2={156} stroke="#171614" strokeWidth={2} />
            </Build>
            <AnimatePresence>
                {step >= 3 && (
                    <motion.g key="calc" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
                        <line x1={40} x2={40} y1={156} y2={196} stroke="var(--orange)" strokeWidth={1.5} />
                        <line x1={32} x2={48} y1={156} y2={156} stroke="var(--orange)" strokeWidth={1.5} />
                        <line x1={32} x2={48} y1={196} y2={196} stroke="var(--orange)" strokeWidth={1.5} />
                        <line x1={40} x2={90} y1={156} y2={106} stroke="var(--orange)" strokeWidth={1} />
                        <text x={96} y={104} fill="#f3ede1" fontSize={20} fontFamily="var(--font-instrument), serif" fontStyle="italic">t = W ÷ (ρ · A)</text>
                        <text x={96} y={124} fill="var(--muted-dark)" fontSize={10} fontFamily={mono} letterSpacing="1.5">TONNAGE ÷ (DENSITY × PAVED AREA)</text>
                    </motion.g>
                )}
            </AnimatePresence>

            {/* 5. The record */}
            <AnimatePresence>
                {step >= 4 && (
                    <motion.g
                        key="stamp"
                        initial={{ opacity: 0, scale: 1.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                    >
                        <g transform="rotate(-7 440 60)">
                            <rect x={330} y={22} width={226} height={78} rx={10} fill="none" stroke="var(--orange)" strokeWidth={3} />
                            <rect x={337} y={29} width={212} height={64} rx={6} fill="none" stroke="var(--orange)" strokeWidth={1} />
                            <text x={443} y={62} textAnchor="middle" fill="var(--orange)" fontSize={26} fontWeight={700} fontFamily={mono} letterSpacing="4">INSPECTED</text>
                            <text x={443} y={82} textAnchor="middle" fill="var(--orange)" fontSize={9} fontFamily={mono} letterSpacing="2">NOTES · SKETCH · CALC SHEET</text>
                        </g>
                    </motion.g>
                )}
            </AnimatePresence>
        </svg>
    );
}

export default function LayerByLayer() {
    const ref = useRef<HTMLElement>(null);
    const [step, setStep] = useState(0);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

    useMotionValueEvent(scrollYProgress, 'change', (p) => {
        setStep(Math.min(layerSteps.length - 1, Math.max(0, Math.floor(p * layerSteps.length))));
    });

    return (
        <section
            id="method"
            ref={ref}
            className="relative bg-[var(--ink)] text-[var(--on)]"
            style={{ height: `${layerSteps.length * 75 + 100}vh` }}
        >
            <div className="sticky top-0 h-[100svh] overflow-hidden grid-paper-dark">
                <div className="wrap h-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 content-center pt-[var(--nav-h)] pb-8">
                    <div className="lg:col-span-5 order-2 lg:order-1">
                        <p className="eyebrow !text-[var(--muted-dark)] mb-5">02 · Layer by layer</p>
                        <h2 className="h-section mb-6 lg:mb-10">
                            How I check a <span className="serif-accent">road.</span>
                        </h2>
                        <ol className="space-y-1">
                            {layerSteps.map((s, i) => {
                                const active = i === step;
                                return (
                                    <li key={s.layer} className="border-t border-[var(--line-dark)]">
                                        <div className={`flex items-baseline gap-4 py-2.5 lg:py-3 transition-colors duration-500 ${active ? 'text-[var(--on)]' : 'text-[var(--muted-dark)]/60'}`}>
                                            <span className={`font-mono text-xs ${active ? 'text-[var(--orange)]' : ''}`}>0{i + 1}</span>
                                            <span className="text-lg lg:text-xl font-medium tracking-tight">{s.layer}</span>
                                        </div>
                                        <AnimatePresence initial={false}>
                                            {active && (
                                                <motion.p
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.45, ease }}
                                                    className="overflow-hidden pl-8 text-[var(--muted-dark)] leading-relaxed text-sm lg:text-base"
                                                >
                                                    <span className="block pb-4">{s.check}</span>
                                                </motion.p>
                                            )}
                                        </AnimatePresence>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>
                    <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
                        <div className="relative max-w-[640px] w-full mx-auto">
                            <CrossSection step={step} />
                            <div className="mt-3 flex justify-between font-mono text-[0.64rem] tracking-[0.16em] uppercase text-[var(--muted-dark)]">
                                <span>Typical section · not to scale</span>
                                <span className="tabular-nums">Layer {step + 1} / {layerSteps.length}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
