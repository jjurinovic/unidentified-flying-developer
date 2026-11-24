import type { PageMissionProps } from "@/components/page-mission/PageMission";
import { missionStatusLabels } from "@ufd/ui/blocks/mission-map/mission-status/MissionStatus";
import type { MissionStatusValue, PlanetType } from "@ufd/ui/blocks/mission-map/planet/Planet";
import type { Metadata } from "next";
import type { ResultOf } from "../graphql";
import { normalizeSeo } from "../seo/normalize";
import { normalizeFocalImage } from "../shared/image";
import { inspectFields } from "../shared/inspect";
import { normalizeRichText } from "../shared/rich-text";
import type { MissionQuery } from "./query";
import {
    markdownBlocks,
    markdownHeading,
    markdownImage,
    richTextToMarkdown,
} from "../shared/markdown";

export type MissionContent = Omit<PageMissionProps, "backHref">;

export interface Mission {
    content: MissionContent;
    metadata: Metadata;
}

const STATUSES: readonly MissionStatusValue[] = ["completed", "in-orbit", "crashed"];
const PLANET_TYPES: readonly PlanetType[] = ["rocky", "gas", "ice", "ringed"];

export const parseMissionStatus = (value: string | null | undefined): MissionStatusValue =>
    STATUSES.find((status) => status === value) ?? "in-orbit";

export const parsePlanetType = (value: string | null | undefined): PlanetType =>
    PLANET_TYPES.find((type) => type === value) ?? "rocky";

export const normalizeMission = (
    data: ResultOf<typeof MissionQuery>,
    preview: boolean,
): Mission | null => {
    const mission = data.missionCollection?.items[0];

    if (!mission?.title || !mission.summary) {
        return null;
    }

    return {
        content: {
            title: mission.title,
            summary: mission.summary,
            status: parseMissionStatus(mission.status),
            planetType: parsePlanetType(mission.planetType),
            cover: normalizeFocalImage(mission.cover),
            content: normalizeRichText(mission.body),
            inspect: inspectFields(preview, mission.sys.id, {
                title: "title",
                summary: "summary",
                status: "status",
                planetType: "planetType",
                cover: "cover",
                content: "body",
            }),
        },
        metadata: normalizeSeo(mission.seo, {
            title: mission.title,
            description: mission.summary,
        }),
    };
};

export const missionToMarkdown = ({
    title,
    summary,
    status,
    cover,
    content,
}: MissionContent): string =>
    markdownBlocks(
        markdownHeading(1, title),
        `_${missionStatusLabels[status]}_`,
        `> ${summary}`,
        cover && markdownImage(cover),
        richTextToMarkdown(content),
    );
