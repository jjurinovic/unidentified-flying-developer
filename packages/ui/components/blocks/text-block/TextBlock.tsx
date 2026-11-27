import { RichText, type RichTextNode } from "../../primitives/rich-text/RichText";
import type { Inspect } from "../../../utils/inspect";
import styles from "./TextBlock.module.scss";

export interface TextBlockProps {
    title?: string;
    content: RichTextNode[];
    inspect?: Inspect<"title" | "content">;
}

export const TextBlock = ({ title, content, inspect }: TextBlockProps) => (
    <section className={[styles.textBlock, title && styles.withTitle].filter(Boolean).join(" ")}>
        {title && (
            <h2 className={styles.title} {...inspect?.title}>
                {title}
            </h2>
        )}
        <div className={styles.body} {...inspect?.content}>
            <RichText content={content} />
        </div>
    </section>
);
