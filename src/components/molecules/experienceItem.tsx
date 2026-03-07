interface ExperienceItemProps {
    title: string;
    company: string;
    date: string;
    description: string;
    highlights: string[];
}

export interface ExperienceItemComponentProps {
    key: number;
    experience: ExperienceItemProps;
}

export function ExperienceItem({ key, experience }: ExperienceItemComponentProps) {
    return (
        <div className="timeline-item" key={key}>
            <div className="timeline-dot"></div>
            <div className="timeline-content">
                <h3 className="text-xl font-semibold text-gray-50 mb-1">{experience.title}</h3>
                <h4 className="text-primary-500 font-medium mb-1">{experience.company}</h4>
                <span className="timeline-date text-gray-300">{experience.date}</span>
                <p className="text-gray-50 leading-relaxed mb-4">{experience.description}</p>
                <ul className="space-y-2">
                    {experience.highlights.map((highlight, i) => (
                        <li key={i} className="timeline-list-item text-gray-50">{highlight}</li>
                    ))}
                </ul>
            </div>
        </div>
    )
}