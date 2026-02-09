interface SocialLinkProps {
    children: React.ReactNode;
    href?: string;
}

export function SocialLink({ children, href = "#" }: SocialLinkProps) {
    return (
        <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="social-link"
        >
            {children}
        </a>
    )
}