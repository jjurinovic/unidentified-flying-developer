import Link from "next/link";
import { Fragment } from "react";
import type { Inspect } from "../../../utils/inspect";
import { Image, type ImageData } from "../../primitives/image/Image";
import { Sighting } from "./sighting/Sighting";
import styles from "./Hero.module.scss";

export interface HeroProps {
    eyebrow?: string;
    headline: string;
    subline?: string;
    image?: ImageData;
    character?: ImageData;
    sighting?: ImageData;
    cta?: { label: string; href: string };
    inspect?: Inspect<
        "eyebrow" | "headline" | "subline" | "image" | "character" | "sighting" | "cta"
    >;
}

const Space = ({ hud }: { hud: boolean }) => (
    <span className={styles.space} aria-hidden="true">
        <span className={styles.nebula} />
        <span className={styles.starsFar} />
        <span className={styles.starsNear} />
        {hud && (
            <svg className={styles.hud} viewBox="0 0 400 600" preserveAspectRatio="xMinYMid meet">
                <path d="M40 560 V340 L20 320 V60 L60 20 H180 L200 40 H300" />
                <path d="M60 520 V360 M200 580 H340 L360 560" />
            </svg>
        )}
    </span>
);

const Initials = ({ text }: { text: string }) =>
    text.split(" ").map((word, index) => (
        <Fragment key={index}>
            {index > 0 && " "}
            <span className={styles.initial}>{word.charAt(0)}</span>
            {word.slice(1)}
        </Fragment>
    ));

const FirstLetter = ({ text }: { text: string }) => (
    <>
        <span className={styles.initial}>{text.charAt(0)}</span>
        {text.slice(1)}
    </>
);

const variantClass = (image?: ImageData, character?: ImageData) => {
    if (character) {
        return styles.scene;
    }
    return image ? undefined : styles.compact;
};

export const Hero = ({
    eyebrow,
    headline,
    subline,
    image,
    character,
    sighting,
    cta,
    inspect,
}: HeroProps) => (
    <section className={[styles.hero, variantClass(image, character)].filter(Boolean).join(" ")}>
        {(character || !image) && <Space hud={Boolean(character)} />}
        {!character && image && (
            <Image
                image={image}
                sizes="100vw"
                fill
                preload
                className={styles.background}
                inspect={inspect?.image}
            />
        )}
        {!character && !image && <Sighting image={sighting} inspect={inspect?.sighting} />}
        <div className={styles.content}>
            <div className={styles.text}>
                {eyebrow && (
                    <p className={styles.eyebrow} {...inspect?.eyebrow}>
                        {eyebrow}
                    </p>
                )}
                <h1 className={styles.headline} {...inspect?.headline}>
                    {character ? (
                        <Initials text={headline} />
                    ) : image ? (
                        headline
                    ) : (
                        <FirstLetter text={headline} />
                    )}
                </h1>
                {subline && (
                    <p className={styles.subline} {...inspect?.subline}>
                        {subline}
                    </p>
                )}
                {cta && (
                    <Link href={cta.href} className={styles.cta} {...inspect?.cta}>
                        {cta.label}
                    </Link>
                )}
            </div>
            {character && (
                <span className={styles.character} {...inspect?.character}>
                    <Image
                        image={character}
                        sizes="(min-width: 768px) 50vw, 90vw"
                        preload
                        className={styles.characterImage}
                    />
                </span>
            )}
        </div>
    </section>
);
