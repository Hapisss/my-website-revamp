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
        title: "Fullstack Web Developer",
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
