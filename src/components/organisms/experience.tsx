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
        description: "Develop and maintain internal web applications for accounting and booking systems using modern full-stack technologies, while overseeing IT infrastructure and supporting strategic initiatives.",
        highlights: [
            "Developed and maintained an internal accounting system web application using Angular for the front end and NestJS for the back end",
            "Designed and developed a Meeting Room Booking System web application, utilizing React for the front end and Go for the back end.",
            "Implemented and integrated RESTful APIs, ensuring data consistency between front-end and back-end services.",
            "Collaborated with finance and internal stakeholders to translate accounting workflows into functional system features.",
            "Assisted in planning and coordinating application enhancements, including gathering requirements and defining project timelines for upcoming internal projects.",
            "Participated in research and information gathering for potential future IT projects and system improvements.",
            "Maintained and monitored server data backup processes to ensure data availability and business continuity.",
            "Supported IT procurement activities, including hardware and software needs assessment, vendor coordination, and documentation.",
            "Attended IT seminars and technology-related events to stay informed about industry trends and potential solutions relevant to the organization.",
            "Provided day-to-day office IT operational support, including basic troubleshooting for printers, laptops, and PCs to ensure smooth daily operations.",
            "Assisted in non-technical operational tasks, such as summarizing meeting minutes (notulensi) and preparing structured scripts for AI narration or documentation purposes.",
            "Worked directly under the President Director, supporting IT-related initiatives and cross-functional coordination."
        ]
    },
    {
        title: "Frontend Web Developer",
        company: "PT. Infosys Solusi Terpadu",
        date: "February 2023 - Present",
        description: "Developed and maintained frontend for Bank Jatim and Bank Victoria projects, delivering secure Internet Business Banking (IBB) interfaces and portal systems.",
        highlights: [
            "Built reusable UI components using React.js and Atomic Design principles.",
            "Integrated frontend with secure RESTful APIs using Axios.",
            "Collaborated with backend teams to optimize data flow and ensure system reliability.",
            "Delivered scalable and maintainable code with consistent branding and user-focused design."
        ]
    },
    {
        title: "Frontend Web Developer",
        company: "PT. Paramadaksa Teknologi Nusantara",
        date: "September 2020 - October 2023",
        description: "Contributed to the development of multiple B2B web platforms including logistics, inventory management, communication, and company profile systems.",
        highlights: [
            "Translated Figma/UI designs into responsive, pixel-perfect interfaces using React.js and Tailwind CSS.",
            "Implemented Ant Design components for consistent UI and faster development.",
            "Integrated backend APIs and managed version control workflows using Git.",
            "Applied Atomic Design methodology to ensure reusability and maintainability."
        ]
    },
    {
        title: "Android Developer",
        company: "PT. Paramadaksa Teknologi Nusantara",
        date: "January 2021 - August 2022",
        description: "Developed mobile applications within a super-app ecosystem, focusing on warehouse-store communication and e-commerce features.",
        highlights: [
            "Built timeline and communication features for warehouse-store mobile application",
            "Designed and implemented user interface for shopping points redemption system",
            "Focused on delivering smooth user experiences and cross-team collaboration"
        ]
    },
    {
        title: "Web Designer Intern",
        company: "PT. Multi Kontrol Nusantara",
        date: "July 2019 - September 2019",
        description: "Designed and developed a company profile website using WordPress, ensuring brand consistency and optimized performance.",
        highlights: [
            "Built a complete WordPress-based company profile website.",
            "Customized themes and optimized load times.",
            "Maintained brand consistency across all design elements."
        ]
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
