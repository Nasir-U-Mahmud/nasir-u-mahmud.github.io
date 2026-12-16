'use client';

import { motion } from 'framer-motion';
import { competencies } from '@/content/profile';
import Reveal from './ui/Reveal';

export default function Services() {
    return (
        <section id="focus" className="pt-28 md:pt-40 pb-4">
            <div className="wrap">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 md:mb-20">
                    <div className="lg:col-span-7">
                        <p className="eyebrow mb-6">03 · Focus</p>
                        <h2 className="h-section">
                            What I bring <br className="hidden md:block" />
                            to the <span className="serif-accent">job.</span>
                        </h2>
                    </div>
                    <Reveal className="lg:col-span-5 lg:pt-14">
                        <p className="text-lg text-[var(--lead)] leading-relaxed">
                            Six things I do well, written the way a spec sheet would list them: a code, a scope and what it covers.
                        </p>
                    </Reveal>
                </div>

                <div role="table" aria-label="Areas of focus" className="border-t-2 border-[var(--ink)]">
                    <div role="row" className="hidden md:grid grid-cols-12 gap-6 py-3 border-b border-[var(--line)] font-mono text-[0.66rem] tracking-[0.16em] uppercase text-[var(--muted)]">
                        <span role="columnheader" className="col-span-2">Item</span>
                        <span role="columnheader" className="col-span-4">Scope</span>
                        <span role="columnheader" className="col-span-6">Covers</span>
                    </div>
                    {competencies.map((c, i) => (
                        <motion.div
                            role="row"
                            key={c.code}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                            transition={{ duration: 0.6, delay: i * 0.05, ease: [0.2, 0.7, 0.2, 1] }}
                            className="group relative isolate grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 py-6 md:py-8 border-b border-[var(--line)] overflow-hidden"
                        >
                            <span className="absolute inset-0 -z-10 bg-[var(--ink)] origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-x-100" aria-hidden="true" />
                            <span role="cell" className="md:col-span-2 font-mono text-sm text-[var(--orange)] md:pl-4 transition-colors">{c.code}</span>
                            <span role="cell" className="md:col-span-4 text-2xl md:text-[1.7rem] font-semibold tracking-[-0.03em] leading-tight transition-colors duration-300 group-hover:text-[var(--on)]">
                                {c.title}
                            </span>
                            <span role="cell" className="md:col-span-6 text-[var(--lead)] leading-relaxed transition-colors duration-300 group-hover:text-[var(--muted-dark)] md:pr-4">
                                {c.desc}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
