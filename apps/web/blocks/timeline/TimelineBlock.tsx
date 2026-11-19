import { Timeline } from "@ufd/ui/blocks/timeline/Timeline";
import { getTimeline } from "@/contentful/timeline/fetch";
import type { BlockProps } from "../types";

export const TimelineBlock = async ({ id }: BlockProps) => <Timeline {...await getTimeline(id)} />;
