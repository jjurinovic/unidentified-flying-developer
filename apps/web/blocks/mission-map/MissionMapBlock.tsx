import { MissionMap } from "@ufd/ui/blocks/mission-map/MissionMap";
import { getMissionMap } from "@/contentful/mission-map/fetch";
import type { BlockProps } from "../types";

export const MissionMapBlock = async ({ id }: BlockProps) => {
    const missionMap = await getMissionMap(id);
    return missionMap && <MissionMap {...missionMap} />;
};
