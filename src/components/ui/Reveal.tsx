'use client';

import { motion } from 'framer-motion';

type Props = {
    children: React.ReactNode;
    className?: string;
    delay?: number;
    y?: number;
    as?: 'div' | 'li' | 'article' | 'section';
};

/** Fades and lifts content into place the first time it enters the viewport. */
export default function Reveal({ children, className, delay = 0, y = 28, as = 'div' }: Props) {
    const Tag = motion[as];
    return (
        <Tag
            className={className}
            initial={{ opacity: 0, y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}
        >
            {children}
        </Tag>
    );
}
