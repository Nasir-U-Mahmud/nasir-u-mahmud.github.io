'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { testimonials } from '@/content/profile';

export default function Testimonials() {
    const [current, setCurrent] = useState(0);
    const [dir, setDir] = useState(1);
    const go = (d: number) => {
        setDir(d);
        setCurrent((c) => (c + d + testimonials.length) % testimonials.length);
    };
    const t = testimonials[current];

    return (
        <section id="testimonials" className="py-28 md:py-40 bg-[var(--paper-2)]" aria-roledescription="carousel" aria-label="References">
            <div className="wrap">
                <div className="flex items-end justify-between gap-6 mb-12">
                    <p className="eyebrow">07 · References</p>
                    <div className="flex items-center gap-3">
                        <span className="font-mono text-xs tabular-nums text-[var(--muted)] mr-2">
                            0{current + 1} / 0{testimonials.length}
                        </span>
                        <button type="button" onClick={() => go(-1)} aria-label="Previous reference" className="grid place-items-center w-11 h-11 rounded-full border border-[var(--ink)] hover:bg-[var(--ink)] hover:text-[var(--on)] transition-colors">
                            <ArrowLeft className="w-4 h-4" />
                        </button>
                        <button type="button" onClick={() => go(1)} aria-label="Next reference" className="grid place-items-center w-11 h-11 rounded-full bg-[var(--orange)] text-[var(--on)] hover:bg-[var(--orange-ink)] transition-colors">
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="relative min-h-[22rem] md:min-h-[20rem]" aria-live="polite">
                    <AnimatePresence mode="wait" custom={dir}>
                        <motion.figure
                            key={current}
                            custom={dir}
                            initial={{ opacity: 0, x: dir * 40 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: dir * -40 }}
                            transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                        >
                            <span className="lg:col-span-1 font-serif italic text-[7rem] leading-[0.7] text-[var(--orange)]" aria-hidden="true">&ldquo;</span>
                            <blockquote className="lg:col-span-11">
                                <p className="font-serif text-[clamp(1.6rem,3.2vw,2.75rem)] leading-[1.18] tracking-[-0.01em] max-w-5xl">
                                    {t.text}
                                </p>
                                <figcaption className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2">
                                    <span className="font-semibold text-lg">{t.author}</span>
                                    <span className="font-mono text-[0.68rem] tracking-[0.14em] uppercase text-[var(--muted)]">{t.role} · {t.project}</span>
                                </figcaption>
                            </blockquote>
                        </motion.figure>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
