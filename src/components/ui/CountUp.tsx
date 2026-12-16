'use client';

import { animate, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

/** Counts a number up from zero when it scrolls into view. Non-numeric parts are kept. */
export default function CountUp({ value, className }: { value: string; className?: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
    const reduce = useReducedMotion();
    const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    const [display, setDisplay] = useState(match && !reduce ? `${match[1]}0${match[3]}` : value);

    useEffect(() => {
        if (!match || !inView || reduce) return;
        const [, pre, num, post] = match;
        const target = parseFloat(num);
        const controls = animate(0, target, {
            duration: 1.6,
            ease: [0.2, 0.7, 0.2, 1],
            onUpdate: (v) => setDisplay(`${pre}${Math.round(v)}${post}`),
        });
        return () => controls.stop();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [inView, reduce]);

    return (
        <span ref={ref} className={className} aria-label={value}>
            <span aria-hidden="true">{display}</span>
        </span>
    );
}
