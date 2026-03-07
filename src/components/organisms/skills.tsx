interface SkillItem {
    icon: string;
    name: string;
}

interface SkillCategory {
    title: string;
    skills: SkillItem[];
}

const skillCategories: SkillCategory[] = [
    {
        title: "Frontend Technologies",
        skills: [
            { icon: "fab fa-js-square", name: "JavaScript (ES6+)" },
            { icon: "fab fa-react", name: "React.js" },
            { icon: "fab fa-html5", name: "HTML5" },
            { icon: "fab fa-css3-alt", name: "CSS3" },
            { icon: "fab fa-angular", name: "Angular" },
        ]
    },
    {
        title: "Backend Technologies",
        skills: [
            { icon: "fab fa-node-js", name: "NestJS" },
            { icon: "fab fa-golang", name: "Go" },
        ]
    },
    {
        title: "Styling & Frameworks",
        skills: [
            { icon: "fas fa-palette", name: "Tailwind CSS" },
            { icon: "fas fa-layer-group", name: "Ant Design" },
            { icon: "fas fa-paint-brush", name: "Vanilla CSS" },
        ]
    },
    {
        title: "Tools & Workflow",
        skills: [
            { icon: "fab fa-git-alt", name: "Git" },
            { icon: "fab fa-figma", name: "Figma" },
            { icon: "fas fa-server", name: "Postman" },
            { icon: "fas fa-cogs", name: "Mockoon" },
        ]
    },
    {
        title: "Concepts & Methodologies",
        skills: [
            { icon: "fas fa-sitemap", name: "Atomic Design" },
            { icon: "fas fa-exchange-alt", name: "REST API Integration" },
            { icon: "fas fa-mobile-alt", name: "Responsive Design" },
        ]
    }
];

export function Skills() {
    return (
        <section id="skills" className="py-20 bg-alt">
            <div className="container">
                <h2 className="section-title">Technical Skills</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="card card-hover">
                            <h3 className="text-xl font-semibold text-gray-800 text-center mb-6">
                                {category.title}
                            </h3>
                            <div className="flex flex-col gap-4">
                                {category.skills.map((skill, i) => (
                                    <div
                                        key={i}
                                        className="skill-item"
                                    >
                                        <i className={`${skill.icon} text-2xl text-primary-500`}></i>
                                        <span className="font-medium">{skill.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
