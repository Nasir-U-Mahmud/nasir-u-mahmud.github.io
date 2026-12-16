'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useMemo } from 'react';

// Deterministic PRNG so server and client render identical particles.
function mulberry32(seed: number) {
    return () => {
        seed |= 0;
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const W = 1200;
const ASPHALT_TOP = 84;
const LAYERS = [
    { y: 104, h: 26, fill: 'var(--granular-a)', label: 'GRANULAR A' },
    { y: 130, h: 34, fill: 'var(--granular-b)', label: 'GRANULAR B' },
    { y: 164, h: 56, fill: 'var(--soil)', label: 'SUBGRADE' },
];

const PAVE_START = 1.5; // s
const PAVE_DURATION = 3.6; // s
const ROLLER_START_X = -140;

/**
 * A road cross-section that builds itself: aggregate settles into the granular
 * layers, then a roller travels the alignment and the asphalt mat appears behind it.
 */
export default function PavingStrip() {
    const reduce = useReducedMotion();

    const stones = useMemo(() => {
        const rand = mulberry32(7);
        const out: { x: number; y: number; r: number; tone: number; delay: number }[] = [];
        LAYERS.slice(0, 2).forEach((layer, li) => {
            const count = li === 0 ? 70 : 90;
            for (let i = 0; i < count; i++) {
                const x = rand() * W;
                out.push({
                    x,
                    y: layer.y + 4 + rand() * (layer.h - 8),
                    r: 1.6 + rand() * (li === 0 ? 2.2 : 3.2),
                    tone: rand(),
                    delay: 0.15 + (x / W) * 0.9 + rand() * 0.25,
                });
            }
        });
        return out;
    }, []);

    const stations = [0, 200, 400, 600, 800, 1000];

    return (
        <div className="relative w-full" aria-hidden="true">
            <svg viewBox={`0 0 ${W} 220`} preserveAspectRatio="none" className="w-full h-[130px] md:h-[170px] block">
                {/* Layers */}
                {LAYERS.map((l, i) => (
                    <motion.rect
                        key={l.label}
                        x={0}
                        y={l.y}
                        width={W}
                        height={l.h}
                        fill={l.fill}
                        initial={reduce ? false : { opacity: 0, scaleY: 0 }}
                        animate={{ opacity: 1, scaleY: 1 }}
                        style={{ transformOrigin: `0px ${l.y + l.h}px` }}
                        transition={{ duration: 0.7, delay: 0.1 + (2 - i) * 0.15, ease: [0.2, 0.7, 0.2, 1] }}
                    />
                ))}

                {/* Aggregate dropping into place */}
                {stones.map((s, i) => (
                    <motion.circle
                        key={i}
                        cx={s.x}
                        cy={s.y}
                        r={s.r}
                        fill={s.tone > 0.66 ? '#efe9dd' : s.tone > 0.33 ? '#7d7466' : '#5f584d'}
                        initial={reduce ? false : { y: -140 - s.tone * 60, opacity: 0 }}
                        animate={{ y: 0, opacity: 0.9 }}
                        transition={{ type: 'spring', stiffness: 140, damping: 16, delay: s.delay }}
                    />
                ))}

                {/* Asphalt mat, laid behind the roller */}
                <motion.rect
                    x={0}
                    y={ASPHALT_TOP}
                    height={20}
                    fill="var(--asphalt)"
                    initial={reduce ? false : { width: 0 }}
                    animate={{ width: W }}
                    transition={{ duration: PAVE_DURATION, delay: PAVE_START, ease: 'linear' }}
                />
                <motion.line
                    x1={0}
                    y1={ASPHALT_TOP + 10}
                    y2={ASPHALT_TOP + 10}
                    stroke="#f3ede1"
                    strokeWidth={1.4}
                    strokeDasharray="22 18"
                    initial={reduce ? false : { x2: 0 }}
                    animate={{ x2: W }}
                    transition={{ duration: PAVE_DURATION, delay: PAVE_START, ease: 'linear' }}
                />

                {/* Station marks appear as the roller passes */}
                {stations.map((st, i) => {
                    const x = (st / 1000) * W * 0.95 + 20;
                    const t = PAVE_START + (x / W) * PAVE_DURATION;
                    return (
                        <motion.g
                            key={st}
                            initial={reduce ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: t, duration: 0.4 }}
                        >
                            <line x1={x} x2={x} y1={ASPHALT_TOP - 26} y2={ASPHALT_TOP - 4} stroke="var(--orange)" strokeWidth={1.5} />
                            <circle cx={x} cy={ASPHALT_TOP - 28} r={3} fill="var(--orange)" />
                            <text
                                x={x + 7}
                                y={ASPHALT_TOP - 22}
                                fill="var(--muted)"
                                fontSize={11}
                                fontFamily="var(--font-jetbrains), monospace"
                                letterSpacing="1"
                            >
                                {`${Math.floor(st / 1000)}+${String(st % 1000).padStart(3, '0')}${i === 0 ? '  BOP' : ''}`}
                            </text>
                        </motion.g>
                    );
                })}

                {/* Layer labels */}
                {LAYERS.map((l) => (
                    <text
                        key={l.label}
                        x={W - 12}
                        y={l.y + l.h / 2 + 4}
                        textAnchor="end"
                        fill={l.label === 'SUBGRADE' ? '#f3ede1' : '#2e2a24'}
                        fontSize={10}
                        fontFamily="var(--font-jetbrains), monospace"
                        letterSpacing="2"
                        opacity={0.75}
                    >
                        {l.label}
                    </text>
                ))}

                {/* Roller */}
                {!reduce && (
                    <motion.g
                        initial={{ x: ROLLER_START_X }}
                        animate={{ x: W + 160 }}
                        transition={{ duration: PAVE_DURATION * ((W + 300) / W), delay: PAVE_START - 0.45, ease: 'linear' }}
                    >
                        {/* chassis */}
                        <rect x={-6} y={38} width={92} height={24} rx={4} fill="var(--orange)" />
                        <rect x={8} y={8} width={40} height={30} rx={3} fill="none" stroke="var(--ink)" strokeWidth={3} />
                        <rect x={14} y={14} width={28} height={14} fill="#f3ede1" opacity={0.75} />
                        <rect x={4} y={4} width={52} height={5} rx={2} fill="var(--ink)" />
                        {/* rear tyre */}
                        <circle cx={10} cy={ASPHALT_TOP - 16} r={16} fill="var(--ink)" />
                        <circle cx={10} cy={ASPHALT_TOP - 16} r={6} fill="#6f685c" />
                        {/* front drum */}
                        <circle cx={82} cy={ASPHALT_TOP - 22} r={22} fill="#3a3631" stroke="var(--ink)" strokeWidth={3} />
                        <motion.line
                            x1={82}
                            y1={ASPHALT_TOP - 40}
                            x2={82}
                            y2={ASPHALT_TOP - 4}
                            stroke="#a39b8c"
                            strokeWidth={2}
                            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
                        />
                        <rect x={62} y={30} width={40} height={8} rx={2} fill="var(--ink)" />
                    </motion.g>
                )}
            </svg>
        </div>
    );
}
