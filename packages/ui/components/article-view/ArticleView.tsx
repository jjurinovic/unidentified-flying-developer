import { formatDate } from "../../utils/format";
import { Image, type ImageData } from "../image/Image";
import { RichText, type RichTextNode } from "../rich-text/RichText";
import styles from "./ArticleView.module.scss";

export interface ArticleViewProps {
    title: string;
    teaser?: string;
    publishedAt?: string;
    author?: string;
    category?: string;
    coverImage?: ImageData;
    content: RichTextNode[];
}

export const ArticleView = ({
    title,
    teaser,
    publishedAt,
    author,
    category,
    coverImage,
    content,
}: ArticleViewProps) => (
    <article className={styles.article}>
        <header className={styles.header}>
            <p className={styles.meta}>
                {publishedAt && <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>}
                {category && <span>{category}</span>}
                {author && <span>by {author}</span>}
            </p>
            <h1 className={styles.title}>{title}</h1>
            {teaser && <p className={styles.teaser}>{teaser}</p>}
        </header>
        {coverImage && (
            <Image
                image={coverImage}
                sizes="(min-width: 1264px) 1200px, 100vw"
                preload
                className={styles.cover}
            />
        )}
        <div className={styles.body}>
            <RichText content={content} />
        </div>
    </article>
);
