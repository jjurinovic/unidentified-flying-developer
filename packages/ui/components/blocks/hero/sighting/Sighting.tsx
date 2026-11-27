import type { InspectAttributes } from "../../../../utils/inspect";
import { Image, type ImageData } from "../../../primitives/image/Image";
import { Ufo } from "../../../primitives/ufo/Ufo";
import styles from "./Sighting.module.scss";

interface SightingProps {
    image?: ImageData;
    inspect?: InspectAttributes;
}

export const Sighting = ({ image, inspect }: SightingProps) => (
    <span className={styles.sighting} aria-hidden="true">
        <span className={styles.beam} />
        <Ufo className={styles.ufo} />
        {image && (
            <span className={styles.object} {...inspect}>
                <Image image={image} sizes="104px" className={styles.objectImage} />
            </span>
        )}
    </span>
);
