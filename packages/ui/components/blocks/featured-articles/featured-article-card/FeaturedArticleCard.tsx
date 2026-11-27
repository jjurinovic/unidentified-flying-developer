import Link from "next/link";
import { formatDate } from "../../../../utils/format";
import { Image, type ImageData } from "../../../primitives/image/Image";
import type { Inspect } from "../../../../utils/inspect";
import { splitLastWord } from "../../../../utils/text";
import styles from "./FeaturedArticleCard.module.scss";

export interface FeaturedArticleCardProps {
    title: string;
    href: string;
    teaser?: string;
    image?: ImageData;
    publishedAt?: string;
    category?: { name: string; slug: string };
    inspect?: Inspect<"title" | "teaser" | "image" | "publishedAt" | "category">;
}

interface Props extends FeaturedArticleCardProps {
    sizes: string;
}

export const FeaturedArticleCard = ({
    title,
    href,
    teaser,
    image,
    publishedAt,
    category,
    sizes,
    inspect,
}: Props) => {
    const [titleStart, titleEnd] = splitLastWord(title);

    return (
        <article className={styles.card}>
            <div className={styles.media}>
                {image ? (
                    <Image
                        image={image}
                        sizes={sizes}
                        fill
                        className={styles.image}
                        inspect={inspect?.image}
                    />
                ) : (
                    <span className={styles.placeholder} aria-hidden="true">
                        🛸
                    </span>
                )}
            </div>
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
                        {titleStart}
                        <span className={styles.titleEnd}>
                            {titleEnd}
                            <span className={styles.arrow} aria-hidden="true">
                                →
                            </span>
                        </span>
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
};
