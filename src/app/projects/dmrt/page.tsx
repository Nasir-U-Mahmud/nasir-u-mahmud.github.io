import Link from 'next/link';
import { ArrowLeft, Calculator, ClipboardCheck, Calendar, Handshake, FlaskConical, ShieldCheck } from 'lucide-react';
import { Metadata } from 'next';
import ImageCarousel from '../../../components/ImageCarousel';

export const metadata: Metadata = {
    title: 'Dhaka Mass Rapid Transit Line 06 | Nasir Uddin Mahmud',
    description: 'Nasir Uddin Mahmud served as Project Coordinator and Site Engineer on the $163M USD Dhaka Mass Rapid Transit (DMRT) Line 06 — a landmark infrastructure project in Bangladesh delivering 95% on-time milestone adherence.',
    keywords: 'Dhaka Mass Rapid Transit, DMRT Line 6, project coordinator civil engineering, mass transit Bangladesh, infrastructure project management, Tekken AML Abenikko JV',
};

const phases = [
    { step: 1, title: 'Geotechnical Investigation', desc: 'Oversaw SPT testing and borehole drilling across 86 pier locations to characterise subsurface conditions.' },
    { step: 2, title: 'Design & Estimation', desc: 'Prepared quantity takeoffs, unit rate analyses, and budget reports aligned with BNBC and ACI 318 standards.' },
    { step: 3, title: 'Procurement & Contracts', desc: 'Evaluated subcontractor bids and negotiated contracts to achieve an 8% reduction in material costs.' },
    { step: 4, title: 'Construction & QC', desc: 'Supervised concrete pouring, rebar placement, and field quality control for elevated guideway structures.' },
    { step: 5, title: 'Scheduling & Controls', desc: 'Managed MS Project schedules across 8 milestones, maintaining 95% on-time delivery.' },
    { step: 6, title: 'Closeout & Reporting', desc: 'Prepared cash flow forecasts, earned value reports, and closeout documentation via Oracle Aconex.' },
];

const contributions = [
    { icon: Calculator, title: 'Cost Engineering', body: 'Led cost estimation, quantity takeoffs, and variance analysis — achieving a 5% cost reduction and 20% improvement in financial tracking accuracy across the $163M budget.' },
    { icon: ClipboardCheck, title: 'Quality Control & Inspections', body: 'Executed QA/QC protocols for concrete, rebar, and structural installations across 86 pier locations with full OBC and BNBC compliance.' },
    { icon: Calendar, title: 'Schedule Management', body: 'Built and maintained MS Project CPM schedules for 8 major milestones with 95% on-time delivery, identifying and resolving critical path conflicts proactively.' },
    { icon: Handshake, title: 'Procurement Negotiation', body: 'Evaluated and negotiated with material suppliers and subcontractors, reducing material costs by 8% without compromising quality or timeline.' },
    { icon: FlaskConical, title: 'Geotechnical Coordination', body: 'Coordinated SPT testing and borehole drilling across all 86 pier foundations, translating geotechnical reports into actionable engineering decisions.' },
    { icon: ShieldCheck, title: 'Safety Leadership', body: 'Enforced site safety standards and toolbox talks, contributing to zero recordable incidents during the 3-year construction engagement.' },
];

const outcomes = [
    { value: '10%', label: 'Rework Reduction' },
    { value: '8%', label: 'Material Savings' },
    { value: '5%', label: 'Cost Reduction' },
    { value: '95%', label: 'Schedule Adherence' },
    { value: '86', label: 'Pier Locations' },
    { value: '20%', label: 'Financial Tracking Improvement' },
];

const tools = [
    'MS Project', 'AutoCAD', 'Oracle Aconex', 'Bluebeam Revu', 'Microsoft Excel',
    'BNBC Standards', 'ACI 318', 'Shop Drawing Review', 'RFI Management',
    'Cost Estimation', 'Quantity Takeoff', 'Cash Flow Forecasting',
    'SPT Testing', 'Borehole Drilling', 'Earned Value Analysis',
];

const dmrtImages = [
    { src: '/dmrt-carousel/DSCF6611.JPG', alt: 'Bauer BG 20H drill rig on site' },
    { src: '/dmrt-carousel/DSCF6795.JPG', alt: 'Pile driving activities with auger' },
    { src: '/dmrt-carousel/DSCF6811.JPG', alt: 'Bauer BG 26 drill rig installation' },
    { src: '/dmrt-carousel/LG-2.jpg', alt: 'Girder launcher on elevated tracks' },
    { src: '/dmrt-carousel/Piling03.jpg', alt: 'Site team photo by the drill rig' },
    { src: '/dmrt-carousel/Piling05.jpg', alt: 'Test pile inaugration day' },
    { src: '/dmrt-carousel/SSP01.jpg', alt: 'Steel screw pile driving' },
    { src: '/dmrt-carousel/SSP02.jpg', alt: 'Steel screw pile driving 2' },
    { src: '/dmrt-carousel/TBM01.jpg', alt: 'Safety toolbox meeting' },
    { src: '/dmrt-carousel/vlcsnap-2021-03-18-16h37m10s483.png', alt: 'Farmgate station concrete pouring operations' }
];

export default function DMRTPage() {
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
                        Infrastructure · $163M USD
                    </span>
                </div>
            </div>

            {/* Hero */}
            <section className="bg-[#0F172A] py-24 px-4 md:px-8 lg:px-16">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <span className="section-label text-[var(--primary)] mb-6 block">
                                PROJECT CASE STUDY · INFRASTRUCTURE · 2018–2021
                            </span>
                            <h1 className="text-4xl lg:text-6xl font-bold text-white leading-tight mb-6">
                                DHAKA MASS RAPID TRANSIT{' '}
                                <span className="text-[var(--accent)]">LINE 06, CP-05</span>
                            </h1>
                            <p className="text-gray-400 text-lg leading-relaxed">
                                A landmark $163M USD metro rail infrastructure project — the first Mass Rapid Transit system in Bangladesh, connecting Uttara to Motijheel.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { value: '$163M', label: 'Project Value (USD)' },
                                { value: '95%', label: 'On-Time Delivery' },
                                { value: '86', label: 'Pier Locations' },
                                { value: '8%', label: 'Material Cost Reduction' },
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
                            <h2 className="section-title mb-8">A Transformative Infrastructure Undertaking</h2>
                            <div className="space-y-5 text-[var(--muted)] text-lg leading-relaxed">
                                <p>
                                    The DMRT Line 06, Contract Package 05, is one of the most transformative infrastructure undertakings in South Asia, aimed at addressing Dhaka's chronic traffic congestion through a modern elevated rapid transit corridor.
                                </p>
                                <p>
                                    As both Site Engineer (2018–2019) and Project Coordinator (2020–2021) under Tekken-AML-Abenikko JV, I was embedded across every phase, from geotechnical investigations and quality control to cost estimation, scheduling, and stakeholder management.
                                </p>
                                <p>
                                    This dual-role experience offered a rare vantage point, ground-level execution paired with high-level coordination, building a foundation that informs every infrastructure project I engage with today.
                                </p>
                            </div>
                        </div>
                        <div>
                            <div className="card shadow-xl">
                                <h3 className="text-lg font-bold text-[var(--foreground)] mb-6">Project Details</h3>
                                <dl className="space-y-4">
                                    {[
                                        { label: 'Client / Authority', value: 'Dhaka Mass Transit Company Ltd. (DMTCL)' },
                                        { label: 'Joint Venture', value: 'Tekken-AML-Abenikko JV' },
                                        { label: 'Contract Package', value: 'CP-05 (Elevated Guideway)' },
                                        { label: 'Project Value', value: '$163M USD' },
                                        { label: 'Duration', value: 'Jun 2018 – Aug 2021 (3+ years)' },
                                        { label: 'Location', value: 'Dhaka, Bangladesh' },
                                        { label: 'Role(s)', value: 'Site Engineer → Project Coordinator' },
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
                        <ImageCarousel images={dmrtImages} />
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-24 bg-[var(--background)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="section-label">PROJECT PHASES</span>
                        <h2 className="section-title">From Ground to Guideway</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {phases.map((phase) => (
                            <div key={phase.step} className="card card-hover">
                                <p className="text-[var(--primary)] opacity-20 text-5xl font-bold leading-none mb-4">{phase.step}</p>
                                <h3 className="font-semibold text-[var(--foreground)] mb-2 text-sm">{phase.title}</h3>
                                <p className="text-xs text-[var(--muted)] leading-relaxed">{phase.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Contributions */}
            <section className="py-24 bg-[var(--section-bg)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="section-label">KEY CONTRIBUTIONS</span>
                        <h2 className="section-title">Engineering Impact in Detail</h2>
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
            <section className="py-24 bg-[var(--background)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="section-label">MEASURABLE OUTCOMES</span>
                        <h2 className="section-title">Results That Speak</h2>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {outcomes.map((item) => (
                            <div key={item.label} className="border border-[var(--border)] rounded-xl p-6 text-center bg-[var(--card-bg)] hover:border-[var(--primary)] transition-colors">
                                <p className="text-[var(--primary)] text-4xl font-bold">{item.value}</p>
                                <p className="text-xs text-[var(--muted)] uppercase tracking-wide mt-2">{item.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tools & Standards */}
            <section className="py-24 bg-[var(--section-bg)]">
                <div className="container-custom mx-auto">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <span className="section-label">TOOLS & STANDARDS</span>
                        <h2 className="section-title">Technology Stack</h2>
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
                        <h2 className="text-3xl font-bold text-white mb-2">Let's Work Together</h2>
                        <p className="text-gray-400">Have a complex infrastructure project? Let's talk about how I can contribute.</p>
                    </div>
                    <Link href="/#contact" className="btn btn-primary shrink-0">
                        Get in Touch
                    </Link>
                </div>
            </section>
        </main>
    );
}
