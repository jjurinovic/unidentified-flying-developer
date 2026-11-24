import type { MissionMapProps } from "@ufd/ui/blocks/mission-map/MissionMap";
import { missionStatusLabels } from "@ufd/ui/blocks/mission-map/mission-status/MissionStatus";
import { missionPath } from "@/lib/routes";
import type { ResultOf } from "../graphql";
import { parseMissionStatus, parsePlanetType } from "../mission/normalize";
import { inspectFields } from "../shared/inspect";
import type { MissionMapQuery } from "./query";
import { markdownBlocks, markdownHeading, markdownLink, markdownList } from "../shared/markdown";

export const normalizeMissionMap = (
    data: ResultOf<typeof MissionMapQuery>,
    preview: boolean,
): MissionMapProps | null => {
    const missionMap = data.missionMap;

    if (!missionMap) {
        return null;
    }

    return {
        title: missionMap.title ?? undefined,
        inspect: inspectFields(preview, missionMap.sys.id, { title: "title" }),
        missions: (missionMap.missionsCollection?.items ?? []).flatMap((mission) =>
            mission?.title && mission.slug && mission.summary
                ? [
                      {
                          title: mission.title,
                          href: missionPath(mission.slug),
                          summary: mission.summary,
                          status: parseMissionStatus(mission.status),
                          planetType: parsePlanetType(mission.planetType),
                          inspect: inspectFields(preview, mission.sys.id, {
                              title: "title",
                              summary: "summary",
                              status: "status",
                              planetType: "planetType",
                          }),
                      },
                  ]
                : [],
        ),
    };
};

export const missionMapToMarkdown = ({ title, missions }: MissionMapProps): string =>
    markdownBlocks(
        markdownHeading(2, title),
        markdownList(
            missions.map(
                ({ title: missionTitle, href, summary, status }) =>
                    `${markdownLink(missionTitle, href)} (${missionStatusLabels[status]}): ${summary}`,
            ),
        ),
    );
