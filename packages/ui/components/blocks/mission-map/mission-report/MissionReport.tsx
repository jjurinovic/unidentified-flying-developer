import type { Inspect } from "../../../../utils/inspect";
import { Image, type ImageData } from "../../../primitives/image/Image";
import { RichText, type RichTextNode } from "../../../primitives/rich-text/RichText";
import { MissionStatus } from "../mission-status/MissionStatus";
import { Planet, type MissionStatusValue, type PlanetType } from "../planet/Planet";
import styles from "./MissionReport.module.scss";

export interface MissionReportProps {
    summary: string;
    status: MissionStatusValue;
    planetType: PlanetType;
    cover?: ImageData;
    content: RichTextNode[];
    inspect?: Inspect<"summary" | "status" | "planetType" | "cover" | "content">;
}

export const MissionReport = ({
    summary,
    status,
    planetType,
    cover,
    content,
    inspect,
}: MissionReportProps) => (
    <div className={styles.report}>
        <div className={styles.header}>
            <span className={styles.planet} {...inspect?.planetType}>
                <Planet type={planetType} status={status} size="lg" />
            </span>
            <div className={styles.intro}>
                <MissionStatus status={status} inspect={inspect?.status} />
                <p className={styles.summary} {...inspect?.summary}>
                    {summary}
                </p>
            </div>
        </div>
        {cover && (
            <Image
                image={cover}
                sizes="(min-width: 768px) 720px, 100vw"
                className={styles.cover}
                inspect={inspect?.cover}
            />
        )}
        {content.length > 0 && (
            <div className={styles.body} {...inspect?.content}>
                <RichText content={content} />
            </div>
        )}
    </div>
);
