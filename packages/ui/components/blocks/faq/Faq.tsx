import styles from "./Faq.module.scss";

export interface FaqItem {
    id: string;
    question: string;
    answer: string;
}

export interface FaqProps {
    title?: string;
    intro?: string;
    items: FaqItem[];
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

export const Faq = ({ title, intro, items }: FaqProps) => {
    if (items.length === 0) {
        return null;
    }

    return (
        <section className={styles.faq}>
            {(title || intro) && (
                <div className={styles.header}>
                    {title && <h2 className={styles.title}>{title}</h2>}
                    {intro && <p className={styles.intro}>{intro}</p>}
                </div>
            )}

            <div className={styles.list}>
                {items.map((item) => (
                    <details key={item.id} className={styles.item}>
                        <summary className={styles.question}>
                            {item.question}
                            <span className={styles.icon} aria-hidden="true" />
                        </summary>
                        <p className={styles.answer}>{item.answer}</p>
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
