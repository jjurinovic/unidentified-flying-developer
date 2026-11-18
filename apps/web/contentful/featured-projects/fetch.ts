import { cacheLife, cacheTag } from "next/cache";
import { cacheTags, entryTagsIn } from "../shared/cache-tags";
import { queryContentful } from "../shared/client";
import { isPreview } from "../shared/preview";
import { normalizeFeaturedProjects } from "./normalize";
import { FeaturedProjectsQuery } from "./query";

export const getFeaturedProjects = async (id: string) => {
    "use cache";
    cacheLife("max");

    const data = await queryContentful(FeaturedProjectsQuery, { id, preview: await isPreview() });

    cacheTag(cacheTags.entry(id), ...entryTagsIn(data));
    return normalizeFeaturedProjects(data);
};
