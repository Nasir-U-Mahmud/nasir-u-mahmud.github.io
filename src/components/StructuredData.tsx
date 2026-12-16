import { SITE_URL, education, person } from '@/content/profile';

export default function StructuredData() {
    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "name": person.name,
                "jobTitle": "Engineering Intern (EIT), PEO, Field Inspector",
                "url": SITE_URL,
                "sameAs": [person.linkedin],
                "worksFor": {
                    "@type": "Organization",
                    "name": "Engtec Consulting Inc."
                },
                "alumniOf": education.map((e) => ({
                    "@type": "CollegeOrUniversity",
                    "name": e.institution,
                })),
                "address": {
                    "@type": "PostalAddress",
                    "addressRegion": "ON",
                    "addressCountry": "CA"
                },
                "knowsAbout": [
                    "Contract Administration",
                    "Field QA/QC",
                    "Materials and Compaction Testing",
                    "Asphalt and Concrete Inspection",
                    "OPSS",
                    "FIDIC Contracts",
                    "Primavera P6",
                    "MS Project",
                    "Structural Rebar Detailing",
                    "Pavement Rehabilitation",
                    "Mass Rapid Transit Infrastructure"
                ]
            },
            {
                "@type": "WebSite",
                "name": `${person.name}`,
                "url": SITE_URL
            }
        ]
    };

    // JSON-LD is a data block, not executable script. Escape "<" so content
    // can never close the script element early.
    const json = JSON.stringify(structuredData).replace(/</g, '\\u003c');

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: json }}
        />
    );
}
