'use client';

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { event } from '@/lib/gtag';
import { featuredProjects } from '@/content/profile';

type Project = (typeof featuredProjects)[number];

function Card({ project, i, total, progress }: { project: Project; i: number; total: number; progress: MotionValue<number> }) {
    const reduce = useReducedMotion();
    const start = i / total;
    const scale = useTransform(progress, [start, 1], [1, reduce ? 1 : 1 - (total - 1 - i) * 0.05]);
    const dim = useTransform(progress, [start, 1], [0, reduce ? 0 : (total - 1 - i) * 0.18]);

    return (
        <div className="py-3 lg:py-0 lg:sticky lg:h-[100svh] flex items-center" style={{ top: `calc(${i} * 1.75rem)` }}>
            <motion.article
                style={{ scale }}
                className="relative w-full origin-top rounded-[2rem] bg-[var(--ink)] text-[var(--on)] overflow-hidden border border-[var(--line-dark)] shadow-[0_40px_80px_-50px_rgba(0,0,0,0.6)]"
            >
                <motion.div className="absolute inset-0 bg-black pointer-events-none z-10" style={{ opacity: dim }} aria-hidden="true" />
                <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[520px] overflow-hidden group">
                        <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 60vw"
                            className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/70 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[var(--ink)]/40" />
                        <span className="absolute top-5 left-5 font-mono text-[0.66rem] tracking-[0.16em] uppercase bg-[var(--paper)] text-[var(--ink)] rounded-full px-3 py-1.5">
                            {project.index} / 0{total}
                        </span>
                    </div>
                    <div className="lg:col-span-5 p-7 md:p-10 lg:p-12 flex flex-col">
                        <p className="font-mono text-[0.66rem] tracking-[0.16em] uppercase text-[var(--muted-dark)]">
                            {project.place} · {project.years}
                        </p>
                        <h3 className="mt-4 text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold tracking-[-0.04em] leading-[1.02]">
                            {project.title}
                        </h3>
                        <p className="mt-3 serif-accent text-xl">{project.role}</p>
                        <p className="mt-5 text-[var(--muted-dark)] leading-relaxed">{project.summary}</p>
                        <ul className="mt-6 flex flex-wrap gap-2">
                            {project.tags.map((t) => (
                                <li key={t} className="text-xs border border-[var(--line-dark)] rounded-full px-3 py-1.5 text-[var(--on)]/85">
                                    {t}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-auto pt-8">
                            <Link
                                href={`/projects/${project.slug}`}
                                onClick={() => event({ action: 'view_project', category: 'Projects', label: project.title })}
                                className="btn btn-primary"
                            >
                                View case study <ArrowUpRight className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </motion.article>
        </div>
    );
}

export default function Projects() {
    const ref = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

    return (
        <section id="projects" className="relative pt-28 md:pt-40 pb-10">
            <div className="wrap">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                    <div className="lg:col-span-8">
                        <p className="eyebrow mb-6">04 · Selected projects</p>
                        <h2 className="h-section">
                            Work I can <span className="serif-accent">stand behind.</span>
                        </h2>
                    </div>
                    <p className="lg:col-span-4 text-[var(--lead)] leading-relaxed">
                        A metro guideway in Dhaka, paving and site works across the GTA, and rebar detailing for Toronto towers.
                    </p>
                </div>

                <div ref={ref} className="relative mt-6">
                    {featuredProjects.map((p, i) => (
                        <Card key={p.slug} project={p} i={i} total={featuredProjects.length} progress={scrollYProgress} />
                    ))}
                </div>
            </div>
        </section>
    );
}
