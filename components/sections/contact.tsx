import { ArrowUpRight, Mail } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="px-6 py-20 sm:px-10 lg:py-24">
            <div className="w-full max-w-5xl">
                <p className="text-sm font-medium text-secondary">Open to new opportunities</p>
                <div className="mt-3 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                    <div className="max-w-2xl">
                        <h2 className="font-poppins text-3xl font-bold text-primary sm:text-4xl">
                            Let&apos;s connect.
                        </h2>
                        <p className="mt-3 text-base leading-relaxed text-secondary sm:text-lg">
                            I&apos;m interested in systems analyst and coding-focused roles where I can connect user needs with practical solutions.
                        </p>
                    </div>
                    <a
                        href="mailto:nabeelasim0250@gmail.com"
                        className="inline-flex w-fit items-center gap-2 border-b-2 border-primary pb-1 font-semibold text-primary transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                        <Mail size={18} /> Email me <ArrowUpRight size={17} />
                    </a>
                </div>
            </div>
        </section>
    );
}
