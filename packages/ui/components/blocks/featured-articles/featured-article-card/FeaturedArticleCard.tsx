import Link from "next/link";
import { Image, type ImageData } from "../../../primitives/image/Image";
import type { Inspect } from "../../../../utils/inspect";
import styles from "./FeaturedArticleCard.module.scss";

export interface FeaturedArticleCardProps {
    title: string;
    href: string;
    teaser?: string;
    image?: ImageData;
    tags: string[];
    inspect?: Inspect<"title" | "teaser" | "image" | "tags">;
}

interface Props extends FeaturedArticleCardProps {
    sizes: string;
}

const splitLastWord = (text: string): [string, string] => {
    const index = text.lastIndexOf(" ") + 1;
    return [text.slice(0, index), text.slice(index)];
};

export const FeaturedArticleCard = ({
    title,
    href,
    teaser,
    image,
    tags,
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
                {tags.length > 0 && (
                    <ul className={styles.tags} aria-label="Tags" {...inspect?.tags}>
                        {tags.map((tag) => (
                            <li key={tag} className={styles.tag}>
                                {tag}
                            </li>
                        ))}
                    </ul>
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
