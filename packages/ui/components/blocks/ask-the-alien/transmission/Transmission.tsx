import { formatDate } from "../../../../utils/format";
import type { Inspect } from "../../../../utils/inspect";
import styles from "./Transmission.module.scss";

export interface TransmissionProps {
    id: string;
    name: string;
    question: string;
    answer: string;
    askedAt?: string;
    inspect?: Inspect<"name" | "question" | "answer">;
}

export const Transmission = ({ name, question, answer, askedAt, inspect }: TransmissionProps) => (
    <li className={styles.transmission}>
        <div className={styles.incoming}>
            <p className={styles.label}>
                <span aria-hidden="true">▸</span> Incoming
                {askedAt && (
                    <>
                        {" · "}
                        <time dateTime={askedAt}>{formatDate(askedAt)}</time>
                    </>
                )}
            </p>
            <blockquote className={styles.question} {...inspect?.question}>
                {question}
            </blockquote>
            <p className={styles.name} {...inspect?.name}>
                {name}
            </p>
        </div>
        <div className={styles.reply}>
            <p className={styles.label}>
                <span aria-hidden="true">◂</span> Reply
            </p>
            <p className={styles.answer} {...inspect?.answer}>
                {answer}
            </p>
        </div>
    </li>
);
