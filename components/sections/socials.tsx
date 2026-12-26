import { socials } from "@/data/constants";

export default function Socials() {
    return (
        <nav aria-label="Social links">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 md:justify-start">
                {socials.map((social) => {
                    const isEmail = social.url.startsWith("mailto:");
                    return (
                        <li key={social.name}>
                            <a
                                href={social.url}
                                target={isEmail ? undefined : "_blank"}
                                rel={isEmail ? undefined : "noopener noreferrer"}
                                aria-label={social.name}
                                className="inline-flex items-center gap-2 text-sm text-secondary transition-colors hover:text-primary focus-visible:outline-none focus-visible:underline"
                            >
                                {social.icon}
                                <span>{social.name}</span>
                            </a>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
