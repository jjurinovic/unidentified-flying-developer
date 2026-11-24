import { RichText, type RichTextNode } from "../../primitives/rich-text/RichText";
import type { Inspect } from "../../../utils/inspect";
import styles from "./TextBlock.module.scss";

export interface TextBlockProps {
    content: RichTextNode[];
    inspect?: Inspect<"content">;
}

export const TextBlock = ({ content, inspect }: TextBlockProps) => (
    <section className={styles.textBlock} {...inspect?.content}>
        <RichText content={content} />
    </section>
);
