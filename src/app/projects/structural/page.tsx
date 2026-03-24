import Link from 'next/link';
import { ArrowLeft, ShieldCheck, Calendar, Settings, Users } from 'lucide-react';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Structural Detailing Portfolio | Nasir Uddin Mahmud – Structural Engineer',
    description: 'Shop drawings and rebar bar lists for Royal Bayview, Viva Leaside, and Stafford Toronto developments, 100+ tons of rebar detailed monthly to CSA A23.1 and ACI 318 standards with zero project delays.',
    keywords: 'structural detailing engineer Toronto, rebar shop drawings AutoCAD, RebarCAD CSA ACI, Royal Bayview rebar, structural drafting Ontario, rebar fabrication drawings, EIT structural engineer',
};

const workflowSteps = [
    { step: 1, title: 'Drawing Interpretation', desc: 'Review architectural and structural engineer drawings to understand column grids, slab depths, beam schedules, and connection details.' },
    { step: 2, title: 'Takeoff & Quantity', desc: 'Calculate rebar quantities, lengths, and weights from structural drawings, preparing preliminary quantity takeoff reports for estimating.' },
    { step: 3, title: 'Shop Drawing Production', desc: 'Draft detailed placement drawings in AutoCAD and Rebar CAD showing bar placement, spacing, laps, hooks, and cover dimensions per CSA/ACI.' },
    { step: 4, title: 'Bar List Generation', desc: 'Produce fabrication bar lists with unique mark numbers, bend shapes, tag quantities, and bundle groups for efficient fabrication scheduling.' },
    { step: 5, title: 'Review & Coordination', desc: 'Coordinate with the EOR and site team for shop drawing approval, incorporating engineer markups and issuing revised for-construction documents.' },
    { step: 6, title: 'Site Support', desc: 'Provide interpretation support during construction, clarifying drawing intent and resolving field RFIs to prevent placement errors.' },
];

const featuredProjects = [
    {
        label: 'HIGH-RISE RESIDENTIAL · NORTH YORK',
        name: 'Royal Bayview',
        desc: 'A landmark residential tower in North York requiring extensive post-tensioned slab and shear wall detailing across multiple floors.',
        bullets: [
            'Shear wall and core wall rebar detailing to CSA A23.3',
            'Post-tensioned slab reinforcement coordination',
            'Column schedule production and bar list generation',
            'RFI support for 15+ field queries during construction',
        ],
    },
    {
        label: 'MIXED-USE DEVELOPMENT · EAST YORK',
        name: 'Viva Leaside',
        desc: 'A mixed-use residential and commercial development in East York with complex transfer slab and podium structure requirements.',
        bullets: [
            'Transfer slab reinforcement - high-density rebar zones',
            'Coordination with PT tendons and rebar clearance verification',
            'Shop drawings for parkade ramp and retaining walls',
            'Timetable development to align with pour sequence',
        ],
    },
    {
        label: 'RESIDENTIAL DEVELOPMENT · TORONTO',
        name: 'Stafford Project',
        desc: 'A Toronto residential development with tight construction schedules demanding rapid turnaround on shop drawings without accuracy trade-offs.',
        bullets: [
            'Foundation mat and grade beam rebar detail packages',
            'Floor slab and stair reinforcement drawings',
            'Bar list production for fabrication shop coordination',
            'Zero placement errors reported across all pours',
        ],
    },
];

const processCards = [
    { icon: ShieldCheck, title: 'Code Compliance First', body: 'Every drawing references the applicable clause in CSA A23.1, CSA A23.3, or ACI 318, ensuring no ambiguity between detailing intent and code requirement.' },
    { icon: Calendar, title: 'Zero-Delay Scheduling', body: 'Shop drawings were delivered ahead of pour schedules on all three projects, giving contractors adequate review time and eliminating construction stoppages.' },
    { icon: Settings, title: 'Fabrication Efficiency', body: 'Bar lists were structured to minimise offcut waste and optimise bundle groupings, reducing fabrication labour time and material cost.' },
    { icon: Users, title: 'Multi-Party Coordination', body: 'Coordinated between structural engineers of record, general contractors, and rebar fabricators to resolve conflicts before they reached the field.' },
];

const outcomes = [
    { value: '100+', label: 'Tons of Rebar / Month' },
    { value: '0', label: 'Project Delays' },
    { value: '3', label: 'Landmark Projects' },
    { value: '100%', label: 'CSA / ACI Compliance' },
];

const codes = ['CSA A23.1 / A23.3', 'ACI 318-19', 'CSA G30.18', 'NBC 2020', 'OBC 2012', 'CRSI Manual', 'SP-66 Detailing Manual'];

const tools = [
    'AutoCAD 2024', 'Rebar CAD', 'Bluebeam Revu', 'Microsoft Excel',
    'CSA A23.1', 'CSA A23.3', 'ACI 318', 'Shop Drawing Production',
    'Bar List Generation', 'Quantity Takeoff', 'RFI Management',
    'Structural Coordination', 'Fabrication Scheduling', 'Site Inspection',
];

export default function StructuralPage() {
    return (
        <main className="bg-[var(--background)]">

            {/* Back Navigation */}
            <div className="sticky top-0 z-50 bg-[var(--background)]/90 backdrop-blur-md border-b border-[var(--border)]">
                <div className="container-custom mx-auto py-4 flex items-center justify-between">
                    <Link
                        href="/#projects"
                        className="flex items-center gap-2 text-[var(--muted)] hover:text-[var(--primary)] transition-colors text-sm font-medium"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Projects
                    </Link>
                    <span className="text-xs font-mono text-[var(--muted)] bg-[var(--section-bg)] border border-[var(--border)] px-3 py-1 rounded-full">
                        Design · Toronto, ON
                    </span>
                </div>
            </div>

            {/* Hero */}
            <section className="bg-[#0F172A] py-24 px-4 md:px-8 lg:px-16">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="section-label text-[var(--primary)] mb-6 block">
                                PROJECT CASE STUDY · DESIGN · 2023
                            </span>
                            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
                                STRUCTURAL{' '}
                                <span className="text-[var(--accent)]">DETAILING</span>{' '}
                                PORTFOLIO
                            </h1>
                            <p className="text-gray-400 text-lg leading-relaxed">
                                Precision shop drawings and rebar bar lists for landmark Toronto-area residential and mixed-use developments, 100+ tons of rebar detailed monthly to CSA and ACI standards.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { value: '100+', label: 'Tons of Rebar / Month' },
                                { value: '0', label: 'Project Delays' },
                                { value: '3', label: 'Landmark Projects' },
                                { value: 'CSA/ACI', label: 'Standards Met' },
                            ].map((stat) => (
                                <div key={stat.label} className="bg-white/5 border border-white/10 rounded-lg p-6">
                                    <p className="text-[var(--accent)] font-bold text-4xl">{stat.value}</p>
                                    <p className="text-gray-400 text-xs uppercase tracking-widest mt-1">{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Project Overview */}
            <section className="py-24 bg-[var(--section-bg)]">
                <div className="container-custom mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div>
                            <span className="section-label">PROJECT OVERVIEW</span>
                            <h2 className="section-title mb-8">Precision from Drawing to Fabrication</h2>
                            <div className="space-y-5 text-[var(--muted)] text-lg leading-relaxed">
                                <p>
                                    Structural detailing is the critical bridge between a structural engineer's design intent and the rebar placer on the construction floor. Every shop drawing must be accurate, code-compliant, constructible, and delivered on schedule, any shortfall creates costly delays.
                                </p>
                                <p>
                                    At Rebar Enterprises Inc., I produced shop drawings and fabrication bar lists for three major Toronto-area residential and mixed-use developments. Using AutoCAD and Rebar CAD, I detailed 100+ tons of rebar monthly to CSA A23.1/A23.3 and ACI 318 standards.
                                </p>
                                <p>
                                    The scope spanned Royal Bayview (North York high-rise), Viva Leaside (East York mixed-use), and Stafford (Toronto residential) — each presenting unique structural systems, tight pour schedules, and close collaboration with engineers of record and general contractors.
                                </p>
                            </div>
                        </div>
                        <div>
                            <div className="card shadow-xl">
                                <h3 className="text-lg font-bold text-[var(--foreground)] mb-6">Engagement Details</h3>
                                <dl className="space-y-4">
                                    {[
                                        { label: 'Employer', value: 'Rebar Enterprises Inc.' },
                                        { label: 'Role', value: 'Structural Detailing Engineer' },
                                        { label: 'Duration', value: 'Feb 2023 – Sept 2023' },
                                        { label: 'Location', value: 'North York, ON' },
                                        { label: 'Projects', value: 'Royal Bayview, Viva Leaside, Stafford' },
                                        { label: 'Volume', value: '100+ tons of rebar per month' },
                                        { label: 'Standards', value: 'CSA A23.1/A23.3, ACI 318, CSA G30.18' },
                                    ].map((item) => (
                                        <div key={item.label} className="flex flex-col gap-0.5 pb-4 border-b border-[var(--border)] last:border-0 last:pb-0">
                                            <dt className="text-[var(--primary)] text-xs uppercase font-semibold tracking-wide">{item.label}</dt>
                                            <dd className="text-[var(--foreground)] font-medium">{item.value}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Detailing Workflow */}
            <section className="py-24 bg-[var(--background)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="section-label">DETAILING WORKFLOW</span>
                        <h2 className="section-title">From Drawing to Fabrication</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {workflowSteps.map((step) => (
                            <div key={step.step} className="card card-hover">
                                <p className="text-[var(--primary)] opacity-20 text-5xl font-bold leading-none mb-4">{step.step}</p>
                                <h3 className="font-semibold text-[var(--foreground)] mb-2 text-sm">{step.title}</h3>
                                <p className="text-xs text-[var(--muted)] leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Projects */}
            <section className="py-24 bg-[var(--section-bg)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="section-label">FEATURED PROJECTS</span>
                        <h2 className="section-title">Landmark Toronto Developments</h2>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {featuredProjects.map((project) => (
                            <div key={project.name} className="card card-hover border-t-2 border-[var(--primary)] flex flex-col">
                                <span className="section-label text-xs mb-3">{project.label}</span>
                                <h3 className="text-2xl font-bold text-[var(--foreground)] mb-4">{project.name}</h3>
                                <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">{project.desc}</p>
                                <ul className="space-y-2 mt-auto">
                                    {project.bullets.map((b) => (
                                        <li key={b} className="text-sm text-[var(--muted)] flex items-start gap-2">
                                            <span className="text-[var(--primary)] font-bold shrink-0">→</span>
                                            {b}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Excellence */}
            <section className="py-24 bg-[var(--background)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="section-label">PROCESS EXCELLENCE</span>
                        <h2 className="section-title">What Sets the Work Apart</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {processCards.map((item) => (
                            <div key={item.title} className="card card-hover">
                                <div className="w-12 h-12 bg-[var(--primary)]/10 rounded-lg flex items-center justify-center mb-5">
                                    <item.icon className="w-6 h-6 text-[var(--primary)]" />
                                </div>
                                <h3 className="font-semibold text-[var(--foreground)] mb-3">{item.title}</h3>
                                <p className="text-sm text-[var(--muted)] leading-relaxed">{item.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Codes & Standards Band */}
            <section className="bg-[#0F172A] py-16 px-4 md:px-8">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-8">
                    <div className="shrink-0">
                        <h2 className="text-2xl font-bold text-white mb-1">Codes & Standards</h2>
                        <p className="text-gray-400 text-sm">All detailing produced to the following</p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {codes.map((code) => (
                            <span key={code} className="border border-white/20 text-gray-300 text-xs px-3 py-1.5 rounded">
                                {code}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* Measurable Outcomes */}
            <section className="py-24 bg-[var(--section-bg)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="section-label">MEASURABLE OUTCOMES</span>
                        <h2 className="section-title">Results That Speak</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {outcomes.map((item) => (
                            <div key={item.label} className="border border-[var(--border)] rounded-xl p-8 text-center bg-[var(--card-bg)] hover:border-[var(--primary)] transition-colors">
                                <p className="text-[var(--primary)] text-4xl font-bold">{item.value}</p>
                                <p className="text-xs text-[var(--muted)] uppercase tracking-wide mt-2">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tools tag cloud */}
            <section className="py-24 bg-[var(--background)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="section-label">TOOLS & SOFTWARE</span>
                        <h2 className="section-title">Detailing Toolkit</h2>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3">
                        {tools.map((tool) => (
                            <span
                                key={tool}
                                className="inline-flex items-center px-3 py-1.5 rounded-full border border-[var(--border)] text-sm text-[var(--muted)] hover:border-[var(--primary)] hover:text-[var(--primary)] transition-colors cursor-default"
                            >
                                {tool}
                            </span>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Band */}
            <section className="bg-[#0F172A] py-20 px-4 md:px-8">
                <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
                    <div>
                        <h2 className="text-3xl font-bold text-white mb-2">Need Structural Detailing?</h2>
                        <p className="text-gray-400">Experienced in AutoCAD and Rebar CAD for CSA and ACI-compliant shop drawings.</p>
                    </div>
                    <Link href="/#contact" className="btn btn-primary shrink-0">
                        Get in Touch
                    </Link>
                </div>
            </section>
        </main>
    );
}
