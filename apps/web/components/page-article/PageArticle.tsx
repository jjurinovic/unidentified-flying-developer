import { AbductionTransition } from "@ufd/ui/features/abduction-transition/AbductionTransition";
import { formatDate } from "@ufd/ui/utils/format";
import { PageNav } from "@ufd/ui/primitives/page-nav/PageNav";
import { Image as ResponsiveImage, type ImageData } from "@ufd/ui/primitives/image/Image";
import { RichText, type RichTextNode } from "@ufd/ui/primitives/rich-text/RichText";
import type { Inspect } from "@ufd/ui/utils/inspect";
import styles from "./PageArticle.module.scss";

export interface PageArticleProps {
    title: string;
    teaser?: string;
    publishedAt?: string;
    author?: string;
    category?: string;
    tags?: string[];
    coverImage?: ImageData;
    content: RichTextNode[];
    backHref?: string;
    next?: { title: string; href: string };
    inspect?: Inspect<
        | "title"
        | "teaser"
        | "publishedAt"
        | "author"
        | "category"
        | "tags"
        | "coverImage"
        | "content"
    >;
}

export const PageArticle = ({
    title,
    teaser,
    publishedAt,
    author,
    category,
    tags = [],
    coverImage,
    content,
    backHref,
    next,
    inspect,
}: PageArticleProps) => (
    <AbductionTransition>
        <main>
            <article className={styles.article}>
                <header className={styles.header}>
                    {category && (
                        <p className={styles.category} {...inspect?.category}>
                            {category}
                        </p>
                    )}
                    <h1 className={styles.title} {...inspect?.title}>
                        {title}
                    </h1>
                    {teaser && (
                        <p className={styles.teaser} {...inspect?.teaser}>
                            {teaser}
                        </p>
                    )}
                    {(publishedAt || author) && (
                        <p className={styles.meta}>
                            {publishedAt && (
                                <time dateTime={publishedAt} {...inspect?.publishedAt}>
                                    {formatDate(publishedAt)}
                                </time>
                            )}
                            {author && <span {...inspect?.author}>by {author}</span>}
                        </p>
                    )}
                </header>
                {coverImage && (
                    <div className={styles.cover}>
                        <ResponsiveImage
                            image={coverImage}
                            sizes="(min-width: 960px) 880px, 100vw"
                            fill
                            preload
                            className={styles.coverImage}
                            inspect={inspect?.coverImage}
                        />
                    </div>
                )}
                <div className={styles.body} {...inspect?.content}>
                    <RichText content={content} />
                </div>
                {tags.length > 0 && (
                    <ul className={styles.tags} aria-label="Tags" {...inspect?.tags}>
                        {tags.map((tag) => (
                            <li key={tag} className={styles.tag}>
                                {tag}
                            </li>
                        ))}
                    </ul>
                )}
                {backHref && (
                    <div className={styles.nav}>
                        <PageNav
                            label="Blog"
                            back={{ label: "Back to the blog", href: backHref }}
                            next={next && { label: "Next sighting", ...next }}
                        />
                    </div>
                )}
            </article>
        </main>
    </AbductionTransition>
);
