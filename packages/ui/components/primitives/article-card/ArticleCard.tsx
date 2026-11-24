import Link from "next/link";
import { formatDate } from "../../../utils/format";
import type { Inspect } from "../../../utils/inspect";
import { Image, type ImageData } from "../image/Image";
import styles from "./ArticleCard.module.scss";

export interface ArticleCardProps {
    title: string;
    href: string;
    teaser?: string;
    publishedAt?: string;
    image?: ImageData;
    category?: { name: string; slug: string };
    inspect?: Inspect<"title" | "teaser" | "publishedAt" | "image" | "category">;
}

export const ArticleCard = ({
    title,
    href,
    teaser,
    publishedAt,
    image,
    category,
    inspect,
}: ArticleCardProps) => (
    <article className={styles.card}>
        {image && (
            <Image
                image={image}
                sizes="(min-width: 768px) 33vw, 100vw"
                className={styles.image}
                inspect={inspect?.image}
            />
        )}
        <div className={styles.body}>
            {(category || publishedAt) && (
                <p className={styles.meta}>
                    {category && (
                        <span className={styles.category} {...inspect?.category}>
                            {category.name}
                        </span>
                    )}
                    {publishedAt && (
                        <time
                            dateTime={publishedAt}
                            className={styles.date}
                            {...inspect?.publishedAt}
                        >
                            {formatDate(publishedAt)}
                        </time>
                    )}
                </p>
            )}
            <h3 className={styles.title} {...inspect?.title}>
                <Link href={href} className={styles.link}>
                    {title}
                </Link>
            </h3>
            {teaser && (
                <p className={styles.teaser} {...inspect?.teaser}>
                    {teaser}
                </p>
            )}
        </div>
    </article>
);
