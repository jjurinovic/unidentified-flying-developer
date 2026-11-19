import Link from "next/link";
import { formatDate } from "../../../utils/format";
import { Image, type ImageData } from "../image/Image";
import styles from "./ArticleCard.module.scss";

export interface ArticleCardProps {
    title: string;
    href: string;
    teaser?: string;
    publishedAt?: string;
    image?: ImageData;
    category?: { name: string; slug: string };
}

export const ArticleCard = ({
    title,
    href,
    teaser,
    publishedAt,
    image,
    category,
}: ArticleCardProps) => (
    <article className={styles.card}>
        {image && (
            <Image image={image} sizes="(min-width: 768px) 33vw, 100vw" className={styles.image} />
        )}
        <div className={styles.body}>
            {(category || publishedAt) && (
                <p className={styles.meta}>
                    {category && <span className={styles.category}>{category.name}</span>}
                    {publishedAt && (
                        <time dateTime={publishedAt} className={styles.date}>
                            {formatDate(publishedAt)}
                        </time>
                    )}
                </p>
            )}
            <h3 className={styles.title}>
                <Link href={href} className={styles.link}>
                    {title}
                </Link>
            </h3>
            {teaser && <p className={styles.teaser}>{teaser}</p>}
        </div>
    </article>
);
