import { SITE_URL } from '@/content/profile';

export const SEO = {
    title: {
        default: "Nasir Uddin Mahmud | Engineering Intern (EIT), PEO · Field QA/QC & Contract Administration",
        template: "%s | Nasir Uddin Mahmud"
    },
    description: "Engineering Intern (EIT), PEO, with an M.Eng from the University of Windsor. Field QA/QC and materials testing on GTA infrastructure, with FIDIC contract administration experience from Dhaka Metro Line 06.",
    openGraph: {
        type: 'website' as const,
        locale: 'en_CA',
        url: SITE_URL,
        siteName: 'Nasir Uddin Mahmud',
        images: [
            {
                url: '/profile_v2.png',
                alt: 'Nasir Uddin Mahmud, Engineering Intern (EIT), PEO',
            },
        ],
    },
    keywords: [
        "Engineering Intern EIT PEO",
        "Contract Administration",
        "Contract Administrator GTA",
        "Field Inspector Mississauga",
        "QA/QC Inspector",
        "Compaction Testing",
        "Asphalt Inspection",
        "OPSS",
        "Project Coordinator",
        "FIDIC",
        "Primavera P6",
        "Dhaka Mass Rapid Transit Line 6",
        "pavement rehabilitation Ontario",
        "structural rebar detailing Toronto",
    ]
};
