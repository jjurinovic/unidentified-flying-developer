import NextImage from "next/image";
import type { CSSProperties } from "react";
import type { InspectAttributes } from "../../../utils/inspect";
import styles from "./Image.module.scss";

export interface FocalPoint {
    x: number;
    y: number;
}

export interface ImageData {
    src: string;
    width: number;
    height: number;
    alt: string;
    focalPoint?: FocalPoint;
}

interface ImageProps {
    image: ImageData;
    sizes: string;
    fill?: boolean;
    preload?: boolean;
    className?: string;
    inspect?: InspectAttributes;
}

export const Image = ({ image, sizes, fill, preload, className, inspect }: ImageProps) => {
    const { focalPoint } = image;

    if (fill && focalPoint) {
        const frameStyle = {
            "--focal-x": focalPoint.x / 100,
            "--focal-y": focalPoint.y / 100,
            "--image-ratio": image.width / image.height,
        } as CSSProperties;

        return (
            <span className={`${styles.frame} ${className ?? ""}`} style={frameStyle} {...inspect}>
                <NextImage
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes={sizes}
                    preload={preload}
                    fetchPriority={preload ? "high" : undefined}
                    className={styles.focalImage}
                />
            </span>
        );
    }

    return (
        <NextImage
            src={image.src}
            alt={image.alt}
            {...(fill ? { fill: true } : { width: image.width, height: image.height })}
            sizes={sizes}
            preload={preload}
            fetchPriority={preload ? "high" : undefined}
            className={className}
            {...inspect}
            style={focalPoint ? { objectPosition: `${focalPoint.x}% ${focalPoint.y}%` } : undefined}
        />
    );
};
