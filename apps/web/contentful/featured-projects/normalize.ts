import type { FeaturedProjectsProps } from "@ufd/ui/blocks/featured-projects/FeaturedProjects";
import type { ResultOf } from "../graphql";
import { normalizeFocalImage } from "../shared/image";
import type { FeaturedProjectsQuery } from "./query";

export const normalizeFeaturedProjects = (
    data: ResultOf<typeof FeaturedProjectsQuery>,
): FeaturedProjectsProps => ({
    title: data.featuredProjects?.title ?? undefined,
    projects: (data.featuredProjects?.projectsCollection?.items ?? []).flatMap((project) =>
        project?.title
            ? [
                  {
                      title: project.title,
                      summary: project.summary ?? undefined,
                      image: normalizeFocalImage(project.image),
                      tags: (project.tags ?? []).flatMap((tag) => (tag ? [tag] : [])),
                      url: project.url ?? undefined,
                  },
              ]
            : [],
    ),
});
