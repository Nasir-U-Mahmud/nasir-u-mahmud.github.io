import Link from 'next/link';
import { ArrowLeft, Zap, FileText, Eye, Users, Scale, FlaskConical } from 'lucide-react';
import { Metadata } from 'next';
import ImageCarousel from '../../../components/ImageCarousel';

export const metadata: Metadata = {
    title: 'Pavement Rehabilitation Projects | Nasir Uddin Mahmud – Field Inspector',
    description: 'Nasir Uddin Mahmud conducted field testing and QA/QC for 50+ ICI pavement rehabilitation projects in the Greater Toronto Area, including Hurontario LRT and Region of York infrastructure.',
    keywords: 'pavement rehabilitation field inspector, ICI construction testing, Hurontario LRT quality control, Region of York civil engineering, asphalt concrete testing Ontario, nuclear gauge density testing',
};

type Material = {
    name: string;
    methods: string[];
};

const materials: Material[] = [
    {
        name: 'Asphalt',
        methods: ['Nuclear Density (ASTM D2950)', 'Core Extraction & Analysis', 'Lift Thickness Verification', 'Temperature Monitoring'],
    },
    {
        name: 'Concrete',
        methods: ['Slump Test (ASTM C143)', 'Air Content (ASTM C231)', 'Cylinder Casting & Curing', 'Compressive Strength Testing', 'Unit Weight Measurement'],
    },
    {
        name: 'Aggregate',
        methods: ['Sieve Analysis (MTO LS-302)', 'Moisture Content', 'Los Angeles Abrasion'],
    },
    {
        name: 'Soil',
        methods: ['Proctor Compaction Test', 'In-Place Density (Nuclear)', 'Moisture-Density Relations', 'CBR Testing', 'Standard Penetration Test'],
    },
    {
        name: 'Rebar',
        methods: ['Placement Inspection', 'Cover Depth Verification', 'Splice Length Checking', 'Mill Certificate Review', 'Bend & Hook Compliance'],
    },
];

const engagements = [
    {
        index: '01',
        title: 'Hurontario LRT Corridor',
        desc: 'Pavement testing and inspection along the Hurontario Light Rail Transit alignment through Mississauga and Brampton, verifying subgrade and asphalt placement to MTO standards.',
        tag: 'Mississauga / Brampton',
    },
    {
        index: '02',
        title: 'Region of York Rehabilitation',
        desc: 'Field testing for multiple road rehabilitation contracts across York Region, covering density, lift thickness, and aggregate verification for arterial road upgrades.',
        tag: 'York Region',
    },
    {
        index: '03',
        title: 'Industrial & Commercial GTA',
        desc: 'QA/QC inspections for ICI building pads, parking structures, and loading dock rehabilitations, including concrete strength and compaction verification.',
        tag: 'Greater Toronto Area',
    },
    {
        index: '04',
        title: 'Municipal Utility Upgrades',
        desc: 'Site inspection and compaction testing for trench reinstatement and utility corridor restorations across multiple GTA municipalities.',
        tag: 'GTA Municipalities',
    },
];

const contributions = [
    { icon: Zap, title: 'Nuclear Gauge Density Testing', body: 'Certified operator for nuclear density gauge (Troxler) for in-place pavement and subgrade density verification to MTO and ASTM D2950 standards.' },
    { icon: FileText, title: 'Field Reporting & Documentation', body: 'Prepared daily field reports, inspection logs, and non-conformance reports using Bluebeam Revu, ensuring complete audit trails per project specifications.' },
    { icon: Eye, title: 'Construction Supervision', body: 'Supervised asphalt and concrete placements in real time, flagging deviations in lift thickness, temperature, or mix grade before they became costly rework.' },
    { icon: Users, title: 'Stakeholder Communication', body: 'Liaised with contractors, general contractors, and municipal representatives to resolve field inspection findings and coordinate retesting efficiently.' },
    { icon: Scale, title: 'Regulatory Compliance', body: 'Ensured 100% compliance with Ontario Building Code, MTO specifications, and CSA A23.1 on every ICI project, with zero regulatory non-conformances recorded.' },
    { icon: FlaskConical, title: 'Lab & Field Integration', body: 'Coordinated between field sampling and laboratory analysis, managing chain of custody for cylinder breaks, aggre-gate sieve analysis, and Proctor companion specimens.' },
];

const outcomes = [
    { value: '50+', label: 'ICI Projects Completed' },
    { value: '15%', label: 'Testing Time Reduction' },
    { value: '100%', label: 'OBC Compliance Rate' },
    { value: '0', label: 'Non-Conformances' },
];

const tools = [
    'Nuclear Density Gauge', 'Radiation Safety (TDG)', 'ASTM D2950', 'ASTM C143',
    'MTO LS-302', 'OBC Standards', 'CSA A23.1', 'Proctor Compaction',
    'Sieve Analysis', 'Bluebeam Revu', 'Field Reporting', 'WHMIS 2015',
    'Working at Heights', 'Concrete Cylinder Testing', 'QA/QC Protocols',
];

const pavementImages = [
    { src: '/pavement-carousel/pavement-1.jpg', alt: 'Catch basin inspection' },
    { src: '/pavement-carousel/pavement-2-new.jpg', alt: 'Concrete pouring inspection' },
    { src: '/pavement-carousel/pavement-3.jpg', alt: 'Pavement rehabilitation progress' },
    { src: '/pavement-carousel/pavement-4.jpg', alt: 'Subgrade and granular base inspection' },
    { src: '/pavement-carousel/pavement-5.jpg', alt: 'Backfilling around catch basin' },
    { src: '/pavement-carousel/pavement-6.jpg', alt: 'Subgrade and granular base inspection' },
    { src: '/pavement-carousel/pavement-7.jpg', alt: 'Quality assurance at ICI construction site' },
    { src: '/pavement-carousel/pavement-8.jpg', alt: 'Dolly pad inspection' },
    { src: '/pavement-carousel/pavement-9.jpg', alt: 'Catch basin inspection' },
    { src: '/pavement-carousel/pavement-10-new.jpg', alt: 'Pavement surface inspection' }
];

export default function PavementPage() {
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
                        Civil Works · 50+ Projects
                    </span>
                </div>
            </div>

            {/* Hero */}
            <section className="bg-[#0F172A] py-24 px-4 md:px-8 lg:px-16">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="section-label text-[var(--primary)] mb-6 block">
                                PROJECT CASE STUDY · CIVIL WORKS · 2024–PRESENT
                            </span>
                            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
                                PAVEMENT{' '}
                                <span className="text-[var(--accent)]">REHABILITATION</span>{' '}
                                PROJECTS
                            </h1>
                            <p className="text-gray-400 text-lg leading-relaxed">
                                Field testing and quality assurance for 50+ ICI construction projects across the Greater Toronto Area — including the Hurontario LRT corridor and Region of York road infrastructure.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { value: '50+', label: 'ICI Projects' },
                                { value: '15%', label: 'Testing Time Reduction' },
                                { value: '100%', label: 'OBC Compliance' },
                                { value: 'GTA', label: 'Region of Operations' },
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
                            <h2 className="section-title mb-8">Quality at Every Lift</h2>
                            <div className="space-y-5 text-[var(--muted)] text-lg leading-relaxed">
                                <p>
                                    Pavement rehabilitation is the backbone of urban resilience — ensuring roads, transit corridors, and industrial surfaces meet long-term performance and safety standards. In the GTA, this work demands adherence to multiple overlapping standards: MTO specifications, CSA A23.1, ASTM, and OBC.
                                </p>
                                <p>
                                    As a Field Inspector at Engtec Consulting Inc., I perform on-site testing and inspection for industrial, commercial, and institutional (ICI) projects across the Greater Toronto Area. My scope spans asphalt density verification, concrete placement inspection, aggregate sampling, and soil compaction testing.
                                </p>
                                <p>
                                    Key engagements include the Hurontario LRT corridor — one of Ontario's major transit capital projects — and multiple Region of York arterial road rehabilitation contracts, where precision and speed of testing are critical to minimising contractor downtime.
                                </p>
                            </div>
                        </div>
                        <div>
                            <div className="card shadow-xl">
                                <h3 className="text-lg font-bold text-[var(--foreground)] mb-6">Engagement Details</h3>
                                <dl className="space-y-4">
                                    {[
                                        { label: 'Employer', value: 'Engtec Consulting Inc.' },
                                        { label: 'Role', value: 'Field Inspector' },
                                        { label: 'Duration', value: 'May 2024 – Present' },
                                        { label: 'Project Count', value: '50+ ICI projects' },
                                        { label: 'Key Clients', value: 'Hurontario LRT, Region of York, Municipal GTA' },
                                        { label: 'Location', value: 'Greater Toronto Area, Ontario' },
                                        { label: 'Standards', value: 'OBC, MTO, CSA A23.1, ASTM' },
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

                    <div className="mt-16">
                        <div className="text-center max-w-2xl mx-auto mb-8">
                            <h3 className="text-2xl font-bold text-[var(--foreground)]">Site Operations Gallery</h3>
                        </div>
                        <ImageCarousel images={pavementImages} />
                    </div>
                </div>
            </section>

            {/* Materials Testing Scope */}
            <section className="py-24 bg-[var(--background)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="section-label">TESTING SCOPE</span>
                        <h2 className="section-title">Materials Tested & Methods Applied</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                        {materials.map((mat) => (
                            <div key={mat.name} className="card">
                                <h3 className="text-[var(--primary)] font-bold text-xl mb-4">{mat.name}</h3>
                                <ul className="space-y-2">
                                    {mat.methods.map((m) => (
                                        <li key={m} className="text-sm text-[var(--muted)] flex items-start gap-1.5">
                                            <span className="text-[var(--primary)] shrink-0">›</span>
                                            {m}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Engagements */}
            <section className="py-24 bg-[var(--section-bg)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="section-label">FEATURED ENGAGEMENTS</span>
                        <h2 className="section-title">Projects Across the GTA</h2>
                    </div>
                    <div className="space-y-6">
                        {engagements.map((eng) => (
                            <div key={eng.index} className="card card-hover flex flex-col md:flex-row items-start md:items-center gap-6">
                                <p className="text-[var(--primary)] opacity-20 font-bold text-5xl shrink-0 leading-none">{eng.index}</p>
                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">{eng.title}</h3>
                                    <p className="text-[var(--muted)] text-sm leading-relaxed">{eng.desc}</p>
                                </div>
                                <span className="shrink-0 text-xs font-semibold text-[var(--primary)] bg-[var(--primary)]/10 px-3 py-1.5 rounded-full whitespace-nowrap">
                                    {eng.tag}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Contributions */}
            <section className="py-24 bg-[var(--background)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="section-label">KEY CONTRIBUTIONS</span>
                        <h2 className="section-title">Field Impact in Detail</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {contributions.map((item) => (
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

            {/* Measurable Outcomes */}
            <section className="py-24 bg-[var(--section-bg)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="section-label">MEASURABLE OUTCOMES</span>
                        <h2 className="section-title">Impact by the Numbers</h2>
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

            {/* Tools & Standards */}
            <section className="py-24 bg-[var(--background)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="section-label">TOOLS & STANDARDS</span>
                        <h2 className="section-title">Field Toolkit</h2>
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
                        <h2 className="text-3xl font-bold text-white mb-2">Need a Field Inspector?</h2>
                        <p className="text-gray-400">Certified and experienced in GTA pavement and ICI construction testing.</p>
                    </div>
                    <Link href="/#contact" className="btn btn-primary shrink-0">
                        Get in Touch
                    </Link>
                </div>
            </section>
        </main>
    );
}
