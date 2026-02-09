import { useState, type FormEvent } from 'react';

interface ContactInfo {
    icon: string;
    title: string;
    value: string;
    href?: string;
}

const contactInfo: ContactInfo[] = [
    {
        icon: "fas fa-envelope",
        title: "Email",
        value: "kakakhafizh16@gmail.com",
        href: "mailto:kakakhafizh16@gmail.com"
    },
    {
        icon: "fas fa-phone",
        title: "Phone",
        value: "+62 813-1926-9250",
        href: "tel:+6281319269250"
    },
    {
        icon: "fas fa-map-marker-alt",
        title: "Location",
        value: "South Tangerang, Banten, Indonesia"
    }
];

export function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        // Handle form submission - you can integrate with EmailJS or other services
        console.log('Form submitted:', formData);
        alert('Thank you for your message! I will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <section id="contact" className="gradient-bg py-20">
            <div className="container">
                <h2 className="section-title text-white!">Let's Work Together</h2>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="text-white">
                        <h3 className="text-2xl font-semibold mb-4">Get In Touch</h3>
                        <p className="opacity-90 leading-relaxed mb-8">
                            I'm always interested in new opportunities and exciting projects.
                            Whether you have a question or just want to say hello, feel free to reach out!
                        </p>

                        <div className="space-y-6 mb-8">
                            {contactInfo.map((item, index) => (
                                <div key={index} className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                                        <i className={`${item.icon} text-lg`}></i>
                                    </div>
                                    <div>
                                        <h4 className="font-semibold mb-1">{item.title}</h4>
                                        {item.href ? (
                                            <a href={item.href} className="opacity-90 hover:opacity-100 transition-opacity">
                                                {item.value}
                                            </a>
                                        ) : (
                                            <span className="opacity-90">{item.value}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Social Links */}
                        <div className="flex gap-4">
                            <a
                                href="https://github.com/Hapisss"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-link"
                            >
                                <i className="fab fa-github"></i>
                            </a>
                            <a
                                href="https://www.linkedin.com/in/muhammad-hafizh-fadhlurrahman/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-link"
                            >
                                <i className="fab fa-linkedin"></i>
                            </a>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="glass rounded-2xl p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <input
                                type="text"
                                placeholder="Your Name"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl bg-white/90 focus:bg-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                            />
                            <input
                                type="email"
                                placeholder="Your Email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl bg-white/90 focus:bg-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                            />
                            <input
                                type="text"
                                placeholder="Subject"
                                required
                                value={formData.subject}
                                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl bg-white/90 focus:bg-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                            />
                            <textarea
                                placeholder="Your Message"
                                rows={5}
                                required
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                className="w-full px-4 py-3 rounded-xl bg-white/90 focus:bg-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all resize-y min-h-[120px]"
                            />
                            <button type="submit" className="btn btn-primary w-full">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
