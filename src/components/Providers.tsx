'use client';

import { MotionConfig } from 'framer-motion';

// Respect the visitor's "reduce motion" setting for every Framer Motion animation.
export default function Providers({ children }: { children: React.ReactNode }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
