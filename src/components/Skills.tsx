import { Asterisk } from 'lucide-react';
import { skills } from '@/content/profile';

/** A strip of site hoarding: hazard tape edges with the toolset running through it. */
export default function Skills() {
    const items = [...skills, ...skills];
    return (
        <section aria-label="Tools and standards" className="bg-[var(--ink)] text-[var(--on)] overflow-hidden">
            <div className="hazard-edge" aria-hidden="true" />
            <h2 className="sr-only">Tools and standards</h2>
            <ul className="sr-only">
                {skills.map((s) => (
                    <li key={s.name}>{s.name}: {s.category}</li>
                ))}
            </ul>
            <div className="py-7 md:py-9" aria-hidden="true">
                <div className="marquee">
                    {items.map((s, i) => (
                        <span key={i} className="flex items-baseline gap-4 px-7 md:px-10 whitespace-nowrap">
                            <span className="text-[clamp(1.6rem,3.4vw,2.8rem)] font-semibold tracking-[-0.04em]">{s.name}</span>
                            <span className="font-mono text-[0.66rem] tracking-[0.16em] uppercase text-[var(--muted-dark)]">{s.category}</span>
                            <Asterisk className="text-[var(--orange)] w-7 h-7 ml-6 self-center" />
                        </span>
                    ))}
                </div>
            </div>
            <div className="hazard-edge" aria-hidden="true" />
        </section>
    );
}
