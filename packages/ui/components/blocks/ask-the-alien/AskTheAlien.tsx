import type { Inspect } from "../../../utils/inspect";
import { QuestionForm } from "./question-form/QuestionForm";
import { Transmission, type TransmissionProps } from "./transmission/Transmission";
import styles from "./AskTheAlien.module.scss";

export type QuestionField = "name" | "email" | "question" | "keepPrivate";

export interface QuestionFormState {
    status: "idle" | "success" | "error";
    message?: string;
    errors?: Partial<Record<QuestionField, string>>;
    values?: Partial<Record<QuestionField, string>>;
}

export type QuestionAction = (
    state: QuestionFormState,
    formData: FormData,
) => Promise<QuestionFormState>;

export interface AskTheAlienProps {
    title?: string;
    intro?: string;
    transmissions: TransmissionProps[];
    action: QuestionAction;
    inspect?: Inspect<"title" | "intro">;
}

export const AskTheAlien = ({ title, intro, transmissions, action, inspect }: AskTheAlienProps) => (
    <section className={styles.askTheAlien}>
        <div className={styles.formColumn}>
            {title && (
                <h2 className={styles.title} {...inspect?.title}>
                    {title}
                </h2>
            )}
            {intro && (
                <p className={styles.intro} {...inspect?.intro}>
                    {intro}
                </p>
            )}
            <QuestionForm action={action} />
        </div>

        <div className={styles.log}>
            <p className={styles.logHeader}>
                <span>Intercepted transmissions</span>
                <span className={styles.logCount}>{transmissions.length}</span>
            </p>

            {transmissions.length > 0 ? (
                <ol className={styles.list}>
                    {transmissions.map((transmission) => (
                        <Transmission key={transmission.id} {...transmission} />
                    ))}
                </ol>
            ) : (
                <p className={styles.empty}>Static on every frequency. Ask the first question.</p>
            )}
        </div>
    </section>
);
