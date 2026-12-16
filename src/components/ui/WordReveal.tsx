'use client';

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
    const opacity = useTransform(progress, range, [0.18, 1]);
    return (
        <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
            {word}
        </motion.span>
    );
}

/** Text that darkens word by word as it scrolls through the viewport. */
export default function WordReveal({ text, className }: { text: string; className?: string }) {
    const ref = useRef<HTMLParagraphElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
    const words = text.split(' ');

    if (reduce) return <p className={className}>{text}</p>;

    return (
        <p ref={ref} className={className}>
            <span className="sr-only">{text}</span>
            <span aria-hidden="true">
                {words.map((w, i) => (
                    <Word key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
                ))}
            </span>
        </p>
    );
}
