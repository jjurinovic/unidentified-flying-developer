import { Stats } from "@ufd/ui/blocks/stats/Stats";
import { getStats } from "@/contentful/stats/fetch";
import type { BlockProps } from "../types";

export const StatsBlock = async ({ id }: BlockProps) => <Stats {...await getStats(id)} />;
