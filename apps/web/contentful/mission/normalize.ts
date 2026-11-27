import type { PageMissionProps } from "@/components/page-mission/PageMission";
import { missionStatusLabels } from "@ufd/ui/blocks/mission-map/mission-status/MissionStatus";
import type { MissionStatusValue, PlanetType } from "@ufd/ui/blocks/mission-map/planet/Planet";
import type { Metadata } from "next";
import { missionPath } from "@/lib/routes";
import type { ResultOf } from "../graphql";
import { normalizeSeo } from "../seo/normalize";
import { normalizeFocalImage } from "../shared/image";
import { inspectFields } from "../shared/inspect";
import { normalizeRichText } from "../shared/rich-text";
import type { MissionOrderQuery, MissionQuery } from "./query";
import {
    markdownBlocks,
    markdownHeading,
    markdownImage,
    markdownMeta,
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
            year: mission.year ?? undefined,
            client: mission.client ?? undefined,
            stack: (mission.stack ?? []).filter((item): item is string => Boolean(item)),
            cover: normalizeFocalImage(mission.cover),
            content: normalizeRichText(mission.body),
            inspect: inspectFields(preview, mission.sys.id, {
                title: "title",
                summary: "summary",
                status: "status",
                planetType: "planetType",
                year: "year",
                client: "client",
                stack: "stack",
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
    year,
    client,
    stack,
    cover,
    content,
}: MissionContent): string =>
    markdownBlocks(
        markdownHeading(1, title),
        `_${markdownMeta(missionStatusLabels[status], year, client, stack?.join(", "))}_`,
        `> ${summary}`,
        cover && markdownImage(cover),
        richTextToMarkdown(content),
    );

export interface MissionLink {
    title: string;
    href: string;
}

export const normalizeNextMission = (
    data: ResultOf<typeof MissionOrderQuery>,
    slug: string,
): MissionLink | undefined => {
    const missions = (data.missionMapCollection?.items[0]?.missionsCollection?.items ?? []).flatMap(
        (mission) =>
            mission?.title && mission.slug
                ? [{ title: mission.title, href: missionPath(mission.slug), slug: mission.slug }]
                : [],
    );
    const index = missions.findIndex((mission) => mission.slug === slug);

    const next = missions[(index + 1) % missions.length];

    if (index < 0 || missions.length < 2 || !next) {
        return undefined;
    }

    return { title: next.title, href: next.href };
};
