import { ExperienceItem } from "../molecules/experienceItem";

interface ExperienceItem {
    title: string;
    company: string;
    date: string;
    description: string;
    highlights: string[];
}

const experiences: ExperienceItem[] = [
    {
        title: "Fullstack Developer",
        company: "PT. Victoria Investama Tbk",
        date: "October 2025 - Present",
        description: "During this role, I developed and maintained internal web applications that support operational and accounting workflows within the organization. My work involved building full-stack systems using technologies such as Angular, React, NestJS, and Go, while integrating RESTful APIs to ensure reliable communication between services. I collaborated closely with internal teams to translate business requirements into functional systems and also supported broader IT initiatives, including system planning, infrastructure support, and technical research for future improvements.",
        highlights: []
    },
    {
        title: "Frontend Web Developer",
        company: "PT. Infosys Solusi Terpadu",
        date: "February 2023 - Present",
        description: "During this role, I worked on web application projects for Bank Jatim and Bank Victoria, developing and maintaining front-end systems for Internet Business Banking (IBB) platforms and internal portal applications. My work involved building reusable React components using Atomic Design principles, integrating secure RESTful APIs, and collaborating closely with backend teams to ensure reliable data flow and scalable interfaces.",
        highlights: []
    },
    {
        title: "Frontend Web Developer",
        company: "PT. Paramadaksa Teknologi Nusantara",
        date: "September 2020 - October 2023",
        description: "Contributed to the development of several B2B web platforms, including systems for logistics, inventory management, internal communication, and company profiles. My work focused on translating UI designs into responsive React-based interfaces, implementing consistent UI components with Ant Design, and integrating backend APIs to support application functionality. The projects emphasized reusable component architecture and maintainable code using Atomic Design principles.",
        highlights: []
    },
    {
        title: "Android Developer",
        company: "PT. Paramadaksa Teknologi Nusantara",
        date: "January 2021 - August 2022",
        description: "Contributed to the development of mobile applications within a super-app ecosystem, focusing on features that support warehouse-store communication and e-commerce functionality. My work included building timeline-based communication features and designing user interfaces for a shopping points redemption system, with an emphasis on delivering smooth user experiences and collaborating closely with cross-functional teams.",
        highlights: []
    },
    {
        title: "Web Designer Intern",
        company: "PT. Multi Kontrol Nusantara",
        date: "July 2019 - September 2019",
        description: "Designed and developed a company profile website using WordPress, focusing on clear presentation, brand consistency, and optimized performance. The work involved customizing themes, structuring content for readability, and ensuring the website delivered a smooth and responsive user experience.",
        highlights: []
    }
];

export function Experience() {
    return (
        <section id="experience" className="py-20">
            <div className="container">
                <h2 className="section-title">Professional Experience</h2>
                <div className="timeline">
                    {experiences.map((exp, index) => (
                        <ExperienceItem key={index} experience={exp} />
                    ))}
                </div>
            </div>
        </section>
    );
}
