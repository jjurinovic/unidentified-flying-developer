import { Timeline } from "@ufd/ui/blocks/timeline/Timeline";
import { getTimeline } from "@/contentful/timeline/fetch";
import type { BlockProps } from "../types";

export const TimelineBlock = async ({ id }: BlockProps) => {
    const timeline = await getTimeline(id);
    return timeline && <Timeline {...timeline} />;
};
