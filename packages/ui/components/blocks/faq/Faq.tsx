import type { Inspect } from "../../../utils/inspect";
import styles from "./Faq.module.scss";

export interface FaqItem {
    id: string;
    question: string;
    answer: string;
    inspect?: Inspect<"question" | "answer">;
}

export interface FaqProps {
    title?: string;
    intro?: string;
    items: FaqItem[];
    inspect?: Inspect<"title" | "intro">;
}

const toJsonLd = (items: FaqItem[]) =>
    JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
    }).replace(/</g, "\\u003c");

export const Faq = ({ title, intro, items, inspect }: FaqProps) => {
    if (items.length === 0) {
        return null;
    }

    return (
        <section className={styles.faq}>
            {(title || intro) && (
                <div className={styles.header}>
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
                </div>
            )}

            <div className={styles.list}>
                {items.map((item) => (
                    <details key={item.id} className={styles.item}>
                        <summary className={styles.question}>
                            <span {...item.inspect?.question}>{item.question}</span>
                            <span className={styles.icon} aria-hidden="true" />
                        </summary>
                        <p className={styles.answer} {...item.inspect?.answer}>
                            {item.answer}
                        </p>
                    </details>
                ))}
            </div>

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: toJsonLd(items) }}
            />
        </section>
    );
};
