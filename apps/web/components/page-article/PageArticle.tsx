import { AbductionTransition } from "@ufd/ui/features/abduction-transition/AbductionTransition";
import { formatDate } from "@ufd/ui/utils/format";
import { Image as ResponsiveImage, type ImageData } from "@ufd/ui/primitives/image/Image";
import { RichText, type RichTextNode } from "@ufd/ui/primitives/rich-text/RichText";
import styles from "./PageArticle.module.scss";

export interface PageArticleProps {
    title: string;
    teaser?: string;
    publishedAt?: string;
    author?: string;
    category?: string;
    coverImage?: ImageData;
    content: RichTextNode[];
}

export const PageArticle = ({
    title,
    teaser,
    publishedAt,
    author,
    category,
    coverImage,
    content,
}: PageArticleProps) => (
    <AbductionTransition>
        <main>
            <article className={styles.article}>
                <header className={styles.header}>
                    <p className={styles.meta}>
                        {publishedAt && (
                            <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
                        )}
                        {category && <span>{category}</span>}
                        {author && <span>by {author}</span>}
                    </p>
                    <h1 className={styles.title}>{title}</h1>
                    {teaser && <p className={styles.teaser}>{teaser}</p>}
                </header>
                {coverImage && (
                    <ResponsiveImage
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
        </main>
    </AbductionTransition>
);
