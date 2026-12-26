import Image from "next/image";
import Socials from "@/components/sections/socials";

export default function Hero() {
    return (
        <section id="hero" className="isolate overflow-hidden px-6 py-24 sm:px-10 lg:py-16">
            <div className="relative z-10 grid w-full max-w-5xl items-center gap-10 md:grid-cols-[1fr_0.82fr] md:gap-16">
                <div className="order-2 text-center md:order-1 md:text-left">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary sm:text-sm">
                        IT · Toronto, Canada
                    </p>
                    <h1 className="mt-5 font-poppins text-4xl font-bold leading-tight text-primary sm:text-5xl lg:text-6xl">
                        Hi, I&apos;m Nabeel.
                    </h1>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-secondary sm:text-xl md:mt-5">
                        I bring hands-on support experience and a growing interest in systems analysis and software development.
                    </p>
                    <div className="mt-7 flex justify-center md:justify-start">
                        <Socials />
                    </div>
                </div>

                <div className="order-1 mx-auto w-full max-w-sm md:order-2 md:max-w-none">
                    <Image
                        src="/images/portrait.webp"
                        alt="Nabeel Asim"
                        width={895}
                        height={1280}
                        sizes="(max-width: 768px) 75vw, 390px"
                        priority
                        className="h-auto w-full rounded-lg object-cover shadow-lg shadow-slate-900/10 dark:shadow-black/30"
                    />
                </div>
            </div>
        </section>
    );
}
