import { GuestbookForm } from "./guestbook-form/GuestbookForm";
import { SightingCard, type SightingCardProps } from "./sighting-card/SightingCard";
import styles from "./Guestbook.module.scss";

export const sightingKinds = [
    { value: "friday-deploy", label: "Friday deploy", icon: "🚀" },
    { value: "bug-0314", label: "Bug at 03:14", icon: "🐛" },
    { value: "ufo", label: "Actual UFO", icon: "🛸" },
    { value: "other", label: "Something else", icon: "✨" },
] as const;

export type SightingKind = (typeof sightingKinds)[number]["value"];

export type SightingField = "name" | "kind" | "location" | "message";

export interface SightingFormState {
    status: "idle" | "success" | "error";
    message?: string;
    errors?: Partial<Record<SightingField, string>>;
    values?: Partial<Record<SightingField, string>>;
}

export type SightingAction = (
    state: SightingFormState,
    formData: FormData,
) => Promise<SightingFormState>;

export interface GuestbookProps {
    title?: string;
    intro?: string;
    sightings: Omit<SightingCardProps, "kindLabel" | "kindIcon">[];
    action: SightingAction;
}

export const Guestbook = ({ title, intro, sightings, action }: GuestbookProps) => {
    const kindOf = (value: string) =>
        sightingKinds.find((kind) => kind.value === value) ?? sightingKinds[3];

    return (
        <section className={styles.guestbook}>
            <div className={styles.formColumn}>
                {title && <h2 className={styles.title}>{title}</h2>}
                {intro && <p className={styles.intro}>{intro}</p>}
                <GuestbookForm action={action} kinds={sightingKinds} />
            </div>

            <div className={styles.reports}>
                <ul className={styles.counts} aria-label="Sightings by kind">
                    {sightingKinds.map((kind) => (
                        <li key={kind.value} className={styles.count}>
                            <span className={styles.countValue}>
                                {sightings.filter((s) => s.kind === kind.value).length}
                            </span>
                            <span className={styles.countLabel}>
                                <span aria-hidden="true">{kind.icon}</span> {kind.label}
                            </span>
                        </li>
                    ))}
                </ul>

                {sightings.length > 0 ? (
                    <ul className={styles.list}>
                        {sightings.map((sighting) => {
                            const kind = kindOf(sighting.kind);
                            return (
                                <SightingCard
                                    key={sighting.id}
                                    {...sighting}
                                    kindLabel={kind.label}
                                    kindIcon={kind.icon}
                                />
                            );
                        })}
                    </ul>
                ) : (
                    <p className={styles.empty}>
                        No confirmed sightings yet. Be the first to report one.
                    </p>
                )}
            </div>
        </section>
    );
};
