import Script from 'next/script';

export default function StructuredData() {
    const structuredData = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Person",
                "name": "Nasir Uddin Mahmud",
                "jobTitle": "Project Coordinator and Field Inspector",
                "url": "https://nasirumahmud.vercel.app",
                "sameAs": [
                    "https://www.linkedin.com/in/nasir-u-mahmud/"
                ],
                "email": "nasiruddin320@gmail.com",
                "worksFor": {
                    "@type": "Organization",
                    "name": "Engtec Consulting Inc."
                },
                "alumniOf": [
                    {
                        "@type": "CollegeOrUniversity",
                        "name": "University of Windsor"
                    },
                    {
                        "@type": "CollegeOrUniversity",
                        "name": "Ahsanullah University of Science and Technology"
                    }
                ],
                "address": {
                    "@type": "PostalAddress",
                    "addressLocality": "Toronto",
                    "addressRegion": "ON",
                    "addressCountry": "Canada"
                },
                "knowsAbout": [
                    "Project Coordination",
                    "Budget Monitoring",
                    "Quality Control",
                    "Field Inspection",
                    "MS Project Management",
                    "AutoCAD & Rebar CAD",
                    "Construction Management",
                    "Infrastructure Projects",
                    "Mass Rapid Transit Infrastructure",
                    "Pavement Rehabilitation",
                    "Structural Rebar Detailing"
                ]
            },
            {
                "@type": "WebSite",
                "name": "Nasir Uddin Mahmud Portfolio",
                "url": "https://nasirumahmud.vercel.app"
            },
            {
                "@type": "ProfessionalService",
                "name": "Civil Engineering Project Coordination Services",
                "provider": {
                    "@type": "Person",
                    "name": "Nasir Uddin Mahmud"
                },
                "areaServed": "Toronto, Ontario, Canada",
                "serviceType": ["Project Coordination", "Field Inspection", "Quality Control"]
            }
        ]
    };

    return (
        <Script
            id="structured-data"
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    );
}
