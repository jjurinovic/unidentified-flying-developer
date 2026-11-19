import { FeaturedProjects } from "@ufd/ui/featured-projects/FeaturedProjects";
import { getFeaturedProjects } from "@/contentful/featured-projects/fetch";
import type { BlockProps } from "../types";

export const FeaturedProjectsBlock = async ({ id }: BlockProps) => (
    <FeaturedProjects {...await getFeaturedProjects(id)} />
);
