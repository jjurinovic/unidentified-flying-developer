import { Image, type ImageData } from "../../../primitives/image/Image";
import styles from "./ProjectCard.module.scss";

export interface ProjectCardProps {
    title: string;
    summary?: string;
    image?: ImageData;
    tags: string[];
    url?: string;
}

interface Props extends ProjectCardProps {
    sizes: string;
}

export const ProjectCard = ({ title, summary, image, tags, url, sizes }: Props) => (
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
                {url ? (
                    <a href={url} target="_blank" rel="noreferrer" className={styles.link}>
                        {title}
                        <span className={styles.arrow} aria-hidden="true">
                            ↗
                        </span>
                    </a>
                ) : (
                    title
                )}
            </h3>
            {summary && <p className={styles.summary}>{summary}</p>}
        </div>
    </article>
);
