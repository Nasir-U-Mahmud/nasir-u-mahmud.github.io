// Single source of truth for the site's personal content.
// Licensure is shown as EIT only. Do not add NPPE / CBA milestones;
// update this file when the P.Eng licence is granted.

export const SITE_URL = 'https://www.nasirumahmud.com';

export const person = {
    name: 'Nasir Uddin Mahmud',
    shortName: 'Nasir Uddin Mahmud',
    headline: 'Engineering Intern (EIT), PEO',
    focus: 'Field QA/QC · Contract Administration · Project Coordination',
    credential: 'Engineering Intern (EIT), PEO',
    location: 'Ontario, Canada',
    email: 'nasiruddin320@gmail.com',
    linkedin: 'https://www.linkedin.com/in/nasir-u-mahmud/',
    linkedinLabel: 'in/nasir-u-mahmud',
    summary:
        'Engineering Intern (EIT), PEO, with an M.Eng from the University of Windsor. I inspect and document infrastructure work across the GTA, and I bring contract administration experience from a FIDIC-governed metro project.',
};

export const aboutParagraphs = [
    'I am a Field Inspector at Engtec Consulting Inc. in Mississauga, doing QA/QC, materials and compaction testing, and site documentation on GTA infrastructure: asphalt, concrete, sub-drains and catch basins.',
    'Every quantity I measure gets field notes, a dimensioned sketch and an Excel calculation sheet. When work does not meet the spec, I write the NCR. Contract administration is part of the job, and it is where I am taking my career.',
    'Before Engtec I detailed rebar for Ontario residential towers, and from 2018 to 2021 I was Site Engineer and Project Coordinator on Dhaka Metro Line 06, handling RFIs, NCRs, submittals and contractor payment verification under FIDIC.',
];

export const highlights = [
    { value: '$163M', label: 'Metro contract package coordinated (DMRT Line 06)' },
    { value: '6+ yrs', label: 'Site, design and inspection experience' },
    { value: '4', label: 'New field inspectors trained (2025–2026)' },
    { value: 'EIT', label: 'Engineering Intern (EIT), PEO' },
];

export const competencies = [
    {
        title: 'Contract Administration Support',
        code: 'CA-01',
        desc: 'RFIs, NCRs, submittal review and contractor payment verification, with FIDIC experience from a metro project.',
    },
    {
        title: 'Field QA/QC & Materials Testing',
        code: 'QC-02',
        desc: 'Compaction, asphalt and concrete testing checked against OPSS, tender specifications and project drawings.',
    },
    {
        title: 'Inspection Records',
        code: 'DOC-03',
        desc: 'Formal field notes, dimensioned sketches and calculation sheets for every quantity measured, reviewed and signed by the project manager.',
    },
    {
        title: 'Quantity Verification',
        code: 'QTY-04',
        desc: 'Measured quantities and back-calculations, such as asphalt thickness from truck-ticket tonnage, density and paved area.',
    },
    {
        title: 'Scheduling & Project Controls',
        code: 'PM-05',
        desc: 'Primavera P6 and MS Project schedules, milestone tracking and cash-flow forecasts.',
    },
    {
        title: 'Structural Rebar Detailing',
        code: 'STR-06',
        desc: 'Shop drawings and bar lists from structural and architectural drawings to CSA/ACI standards.',
    },
];

export type Experience = {
    role: string;
    company: string;
    period: string;
    location: string;
    achievements: string[];
};

export const experiences: Experience[] = [
    {
        role: 'Field Inspector',
        company: 'Engtec Consulting Inc.',
        period: 'May 2024 – Present',
        location: 'Mississauga, ON',
        achievements: [
            'QA/QC, materials and compaction testing on GTA infrastructure: concrete, asphalt, sub-drains and catch basins',
            'Prepare field notes, dimensioned sketches, Excel calculation sheets and NCRs; inspection reports are reviewed and signed by the project manager',
            'Inspect for the owner on a multi-year asphalt and sidewalk rehabilitation at a Vaughan commercial plaza',
            'Trained four new field inspectors (two in 2025, two in 2026)',
        ],
    },
    {
        role: 'Structural Detailer',
        company: 'Rebar Enterprises Inc.',
        period: 'Feb 2023 – Sep 2023',
        location: 'North York, ON',
        achievements: [
            'Detailed rebar for the Royal Bayview, Viva Leaside and Stafford projects',
            'Produced shop drawings and bar lists in AutoCAD and Rebar CAD to CSA/ACI standards',
            'Read structural and architectural drawings to resolve placement conflicts before fabrication',
        ],
    },
    {
        role: 'Site Engineer & Project Coordinator',
        company: 'Tekken-AML-Abenikko JV · DMRT Line 06, CP-05',
        period: 'Jun 2018 – Aug 2021',
        location: 'Dhaka, Bangladesh',
        achievements: [
            'Contract administration support under FIDIC: RFIs, NCRs, submittals and contractor payment verification',
            'Managed MS Project schedules for 8 milestones with 95% on-time delivery',
            'Monitored a $163M USD budget and prepared cash-flow forecasts',
        ],
    },
];

export const education = [
    {
        degree: 'Master of Engineering (M.Eng)',
        field: 'Civil Engineering',
        institution: 'University of Windsor',
        location: 'Windsor, ON, Canada',
        period: 'Sep 2021 – Dec 2022',
        note: 'Golden Key International Honour Society',
    },
    {
        degree: 'Bachelor of Science',
        field: 'Civil Engineering',
        institution: 'Ahsanullah University of Science and Technology (AUST)',
        location: 'Dhaka, Bangladesh',
        period: 'Apr 2014 – May 2018',
        note: '',
    },
];

export const certifications = [
    'Engineering Intern (EIT), PEO',
    'Project Management Competencies (PMC)',
    'WHMIS 2015',
    'Fall Protection / Working at Heights',
    'Confined Space Entry & Monitor',
    'TDG Class 7 & Radiation Safety (Portable Gauge User)',
];

export const skills = [
    { name: 'Primavera P6', category: 'Scheduling' },
    { name: 'MS Project', category: 'Scheduling' },
    { name: 'Bluebeam Revu', category: 'Documentation' },
    { name: 'Oracle Aconex', category: 'Document Control' },
    { name: 'AutoCAD', category: 'Design' },
    { name: 'Rebar CAD', category: 'Design' },
    { name: 'Excel', category: 'Quantities & Analysis' },
    { name: 'OPSS / CSA / ACI', category: 'Standards' },
    { name: 'React & Next.js', category: 'Web Development' },
    { name: 'Node.js & PostgreSQL', category: 'Web Development' },
    { name: 'Python', category: 'Automation' },
    { name: 'FIDIC Contracts', category: 'Contract Administration' },
];

export const testimonials = [
    {
        text: 'During the time spent with Nasir I have found him to be an exceptional Engineer, consistently demonstrating interest, enthusiasm, and a positive attitude focused on all aspects of the project. Nasir has excellent technical and management skills and has consistently proven his ability to perform to tight deadlines under the most stressful of environments.',
        author: 'Mohammad Sarfaraz Uddin',
        role: 'Chief Planning Engineer',
        project: 'Dhaka Metro Rail Project | Aug 29, 2017',
    },
    {
        text: 'Nasir contributed immensely to keeping our project schedules on track. His attention to detail in tracking the $163M budget and his proactive coordination with subcontractors ensured we hit our milestones efficiently.',
        author: 'Hossain Md Shovon',
        role: 'Project Engineer',
        project: 'Dhaka Mass Rapid Transit Line 06',
    },
];

// "Layer by layer": what gets checked at each layer of a road build.
export const layerSteps = [
    {
        layer: 'Subgrade & sub-drains',
        check: 'Sub-drain pipe placement and geotextile wrap checked against OPSS, sides included, before anything is buried.',
    },
    {
        layer: 'Granular base',
        check: 'In-place density tested with a nuclear gauge and compared with the target compaction for each lift.',
    },
    {
        layer: 'Catch basins & concrete',
        check: 'Catch basin frames, backfill and concrete placements inspected; slump, air content and cylinders taken for concrete.',
    },
    {
        layer: 'Asphalt',
        check: 'Placement temperature watched, and lift thickness verified by back-calculating from truck-ticket tonnage, density and paved area.',
    },
    {
        layer: 'The record',
        check: 'Field notes, a dimensioned sketch and an Excel calculation sheet for every quantity. An NCR when the work falls short.',
    },
];

export const featuredProjects = [
    {
        slug: 'dmrt',
        index: '01',
        title: 'Dhaka Mass Rapid Transit Line 06',
        place: 'Dhaka, Bangladesh',
        years: '2018 – 2021',
        image: '/dmrt.png',
        role: 'Site Engineer & Project Coordinator',
        summary: 'Elevated metro guideway package (CP-05). Schedules for 8 milestones, budget tracking on a $163M contract, and RFIs, NCRs, submittals and payment verification under FIDIC.',
        tags: ['$163M contract', 'FIDIC', 'MS Project'],
    },
    {
        slug: 'pavement',
        index: '02',
        title: 'Pavement & Site Works, GTA',
        place: 'Greater Toronto Area',
        years: '2024 – Present',
        image: '/pavement.png',
        role: 'Field Inspector, Engtec Consulting',
        summary: 'Asphalt, concrete, sub-drain and catch basin work across GTA sites, including an owner-side asphalt and sidewalk rehabilitation at a Vaughan commercial plaza.',
        tags: ['Compaction testing', 'OPSS', 'NCRs'],
    },
    {
        slug: 'structural',
        index: '03',
        title: 'Structural Rebar Detailing',
        place: 'Toronto, ON',
        years: '2023',
        image: '/structural.png',
        role: 'Structural Detailer, Rebar Enterprises',
        summary: 'Shop drawings and bar lists for the Royal Bayview, Viva Leaside and Stafford residential projects in AutoCAD and Rebar CAD.',
        tags: ['CSA / ACI', 'AutoCAD', 'Rebar CAD'],
    },
];
