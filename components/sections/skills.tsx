import { skills } from "@/data/constants";

export default function Skills() {
    return (
        <div>
            <h3 className="mb-4 text-sm font-semibold text-primary">Tools I use</h3>
            <dl className="divide-y divide-primary/15 border-y border-primary/15">
                {Object.entries(skills).map(([group, items]) => (
                    <div key={group} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr] sm:gap-5">
                        <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary">
                            {group}
                        </dt>
                        <dd className="text-sm leading-6 text-primary sm:text-base">
                            {items.join(" · ")}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}
