import { formatDate } from "../../../../utils/format";
import styles from "./Transmission.module.scss";

export interface TransmissionProps {
    id: string;
    name: string;
    question: string;
    answer: string;
    askedAt?: string;
}

export const Transmission = ({ name, question, answer, askedAt }: TransmissionProps) => (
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
            <blockquote className={styles.question}>{question}</blockquote>
            <p className={styles.name}>{name}</p>
        </div>
        <div className={styles.reply}>
            <p className={styles.label}>
                <span aria-hidden="true">◂</span> Reply
            </p>
            <p className={styles.answer}>{answer}</p>
        </div>
    </li>
);
