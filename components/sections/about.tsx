import Skills from "@/components/sections/skills";

export default function About() {
    return (
        <section id="about" className="px-6 py-20 sm:px-10 lg:py-24">
            <div className="grid w-full max-w-5xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                <div>
                    <h2 className="font-poppins text-3xl font-bold text-primary sm:text-4xl">
                        About Me
                    </h2>
                    <div className="mt-5 max-w-lg space-y-4 text-base leading-relaxed text-secondary sm:text-lg">
                        <p>
                            I work in IT, where I see how technology works for people in day-to-day use. I&apos;m a Computer Science graduate from Toronto Metropolitan University.
                        </p>
                        <p>
                            I&apos;m working toward systems analyst and coding-focused roles, connecting user needs with clear requirements and practical improvements.
                        </p>
                    </div>
                </div>

                <div className="lg:pt-1">
                    <Skills />
                </div>
            </div>
        </section>
    );
}
