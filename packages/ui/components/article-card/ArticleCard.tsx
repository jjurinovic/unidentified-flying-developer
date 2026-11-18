import Link from "next/link";
import { formatDate } from "../../utils/format";
import { Image, type ImageData } from "../image/Image";
import styles from "./ArticleCard.module.scss";

export interface ArticleCardProps {
    title: string;
    href: string;
    teaser?: string;
    publishedAt?: string;
    image?: ImageData;
}

export const ArticleCard = ({ title, href, teaser, publishedAt, image }: ArticleCardProps) => (
    <article className={styles.card}>
        {image && (
            <Image image={image} sizes="(min-width: 768px) 33vw, 100vw" className={styles.image} />
        )}
        <div className={styles.body}>
            {publishedAt && (
                <time dateTime={publishedAt} className={styles.date}>
                    {formatDate(publishedAt)}
                </time>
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
