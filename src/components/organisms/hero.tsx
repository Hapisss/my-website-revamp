import { ButtonPrimary } from "../atoms/button-primary";
import { ButtonSecondary } from "../atoms/button-secondary";
import { SocialLink } from "../atoms/social-link";

export function Hero() {
    return (
        <section id="home" className="gradient-bg min-h-screen">
            <div className="container grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center min-h-screen py-8 md:py-0">
                {/* Text Content */}
                <div className="text-white text-center md:text-left order-2 md:order-1">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
                        Hi, I'm <span className="accent-text">Hafizh</span>
                    </h1>
                    <h2 className="text-lg sm:text-xl font-medium mb-4 opacity-90">
                        Fullstack Web Developer
                    </h2>
                    <p className="text-base sm:text-lg mb-8 opacity-80 leading-relaxed">
                        Fullstack web developer building enterprise and banking web applications.
                        Strong in front-end development with React, with hands-on experience
                        developing backend services using NestJS. Focused on clean architecture,
                        reliable API integration, and practical solutions that support real business workflows.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 mb-8 justify-center md:justify-start">
                        <ButtonPrimary>Get In Touch</ButtonPrimary>
                        <ButtonSecondary>View My Work</ButtonSecondary>
                    </div>
                    <div className="flex gap-4 justify-center md:justify-start">
                        <SocialLink href="https://github.com/Hapisss">
                            <i className="fab fa-github"></i>
                        </SocialLink>
                        <SocialLink href="https://www.linkedin.com/in/muhammad-hafizh-fadhlurrahman/">
                            <i className="fab fa-linkedin"></i>
                        </SocialLink>
                        <SocialLink href="mailto:kakakhafizh16@gmail.com">
                            <i className="fas fa-envelope"></i>
                        </SocialLink>
                    </div>
                </div>

                {/* Avatar */}
                <div className="flex justify-center items-center order-1 md:order-2">
                    <div className="w-48 h-48 sm:w-64 sm:h-64 md:w-[300px] md:h-[300px] rounded-full bg-white/10 flex items-center justify-center text-5xl sm:text-6xl md:text-[6rem] text-white/80 backdrop-blur-[10px] border-[3px] border-white/20">
                        <i className="fas fa-code"></i>
                    </div>
                </div>
            </div>
        </section>
    )
}