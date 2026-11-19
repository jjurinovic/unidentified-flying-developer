import { RichText, type RichTextNode } from "../../primitives/rich-text/RichText";
import styles from "./TextBlock.module.scss";

export interface TextBlockProps {
    content: RichTextNode[];
}

export const TextBlock = ({ content }: TextBlockProps) => (
    <section className={styles.textBlock}>
        <RichText content={content} />
    </section>
);
