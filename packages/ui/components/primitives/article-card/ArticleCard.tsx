import Link from "next/link";
import { formatDate } from "../../../utils/format";
import type { Inspect } from "../../../utils/inspect";
import { splitLastWord } from "../../../utils/text";
import { Image, type ImageData } from "../image/Image";
import { Ufo } from "../ufo/Ufo";
import styles from "./ArticleCard.module.scss";

export interface ArticleCardProps {
    title: string;
    href: string;
    teaser?: string;
    publishedAt?: string;
    image?: ImageData;
    category?: { name: string; slug: string };
    hidden?: boolean;
    preload?: boolean;
    inspect?: Inspect<"title" | "teaser" | "publishedAt" | "image" | "category">;
}

export const ArticleCard = ({
    title,
    href,
    teaser,
    publishedAt,
    image,
    category,
    hidden,
    preload,
    inspect,
}: ArticleCardProps) => {
    const [titleStart, titleEnd] = splitLastWord(title);

    return (
        <article className={styles.card} hidden={hidden}>
            <div className={styles.media}>
                {image ? (
                    <Image
                        image={image}
                        sizes="(min-width: 1264px) 400px, (min-width: 768px) 50vw, 100vw"
                        fill
                        preload={preload}
                        className={styles.image}
                        inspect={inspect?.image}
                    />
                ) : (
                    <span className={styles.placeholder} aria-hidden="true">
                        <span className={styles.beam} />
                        <Ufo className={styles.ufo} />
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
