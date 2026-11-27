import { Image, type ImageData } from "../../primitives/image/Image";
import { RichText, type RichTextNode } from "../../primitives/rich-text/RichText";
import type { Inspect } from "../../../utils/inspect";
import styles from "./TextBlock.module.scss";

export interface TextBlockProps {
    title?: string;
    image?: ImageData;
    imageCaption?: string;
    content: RichTextNode[];
    inspect?: Inspect<"title" | "image" | "imageCaption" | "content">;
}

export const TextBlock = ({ title, image, imageCaption, content, inspect }: TextBlockProps) => {
    const hasAside = Boolean(title || image);

    return (
        <section
            className={[styles.textBlock, hasAside && styles.withAside].filter(Boolean).join(" ")}
        >
            {hasAside && (
                <div className={styles.aside}>
                    {title && (
                        <h2 className={styles.title} {...inspect?.title}>
                            {title}
                        </h2>
                    )}
                    {image && (
                        <figure className={styles.photo}>
                            <Image
                                image={image}
                                sizes="(min-width: 1024px) 288px, 224px"
                                className={styles.photoImage}
                                inspect={inspect?.image}
                            />
                            {imageCaption && (
                                <figcaption className={styles.caption} {...inspect?.imageCaption}>
                                    {imageCaption}
                                </figcaption>
                            )}
                        </figure>
                    )}
                </div>
            )}
            <div className={styles.body} {...inspect?.content}>
                <RichText content={content} />
            </div>
        </section>
    );
};
