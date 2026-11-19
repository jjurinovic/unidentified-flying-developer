import Link from "next/link";
import { Image, type ImageData } from "../../primitives/image/Image";
import styles from "./Hero.module.scss";

export interface HeroProps {
    headline: string;
    subline?: string;
    image?: ImageData;
    cta?: { label: string; href: string };
}

export const Hero = ({ headline, subline, image, cta }: HeroProps) => (
    <section className={styles.hero}>
        {image && <Image image={image} sizes="100vw" fill preload className={styles.background} />}
        <div className={styles.content}>
            <h1 className={styles.headline}>{headline}</h1>
            {subline && <p className={styles.subline}>{subline}</p>}
            {cta && (
                <Link href={cta.href} className={styles.cta}>
                    {cta.label}
                </Link>
            )}
        </div>
    </section>
);
