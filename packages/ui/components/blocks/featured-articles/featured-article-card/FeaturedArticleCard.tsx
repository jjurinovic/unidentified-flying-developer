import Link from "next/link";
import { Image, type ImageData } from "../../../primitives/image/Image";
import styles from "./FeaturedArticleCard.module.scss";

export interface FeaturedArticleCardProps {
    title: string;
    href: string;
    teaser?: string;
    image?: ImageData;
    tags: string[];
}

interface Props extends FeaturedArticleCardProps {
    sizes: string;
}

export const FeaturedArticleCard = ({ title, href, teaser, image, tags, sizes }: Props) => (
    <article className={styles.card}>
        <div className={styles.media}>
            {image ? (
                <Image image={image} sizes={sizes} fill className={styles.image} />
            ) : (
                <span className={styles.placeholder} aria-hidden="true">
                    🛸
                </span>
            )}
        </div>
        <div className={styles.body}>
            {tags.length > 0 && (
                <ul className={styles.tags} aria-label="Tags">
                    {tags.map((tag) => (
                        <li key={tag} className={styles.tag}>
                            {tag}
                        </li>
                    ))}
                </ul>
            )}
            <h3 className={styles.title}>
                <Link href={href} className={styles.link}>
                    {title}
                    <span className={styles.arrow} aria-hidden="true">
                        →
                    </span>
                </Link>
            </h3>
            {teaser && <p className={styles.teaser}>{teaser}</p>}
        </div>
    </article>
);
