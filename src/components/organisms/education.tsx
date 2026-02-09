interface EducationItem {
    icon: string;
    degree: string;
    school: string;
    date: string;
    description: string;
}

interface CertificationItem {
    icon: string;
    name: string;
}

const educationItems: EducationItem[] = [
    {
        icon: "fas fa-graduation-cap",
        degree: "Bachelor of Computer Science",
        school: "Universitas Terbuka",
        date: "2023 - Present",
        description: "Currently pursuing S.Kom degree with focus on advanced computer science concepts and software engineering principles."
    },
    {
        icon: "fas fa-school",
        degree: "Software Engineering",
        school: "SMK Telkom Sandhy Putra Jakarta",
        date: "2017 - 2020",
        description: "Specialized in software development fundamentals, programming languages, and web technologies."
    }
];

const certifications: CertificationItem[] = [
    { icon: "fas fa-certificate", name: "HackerRank JavaScript (Basic)" },
    { icon: "fas fa-certificate", name: "HackerRank Java (Basic)" },
    { icon: "fas fa-certificate", name: "Dicoding Frontend Web Development" },
    { icon: "fas fa-language", name: "TOEIC Score: 900" },
    { icon: "fas fa-certificate", name: "LPIA English Proficiency" },
    { icon: "fas fa-award", name: "SMK Telkom Certificate of Competence" },
];

export function Education() {
    return (
        <section id="education" className="py-20">
            <div className="container">
                <h2 className="section-title">Education & Certifications</h2>

                {/* Education Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    {educationItems.map((item, index) => (
                        <div key={index} className="card card-hover text-center">
                            <div className="icon-circle mx-auto mb-6">
                                <i className={item.icon}></i>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.degree}</h3>
                            <h4 className="text-primary-500 font-medium mb-2">{item.school}</h4>
                            <span className="text-gray-500 text-sm font-medium block mb-4">{item.date}</span>
                            <p className="text-gray-600 leading-relaxed">{item.description}</p>
                        </div>
                    ))}
                </div>

                {/* Certifications */}
                <div className="card">
                    <h3 className="text-2xl font-semibold text-gray-800 text-center mb-6">
                        Professional Certifications
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {certifications.map((cert, index) => (
                            <div
                                key={index}
                                className="cert-item"
                            >
                                <i className={`${cert.icon} text-xl text-primary-500`}></i>
                                <span className="font-medium">{cert.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
