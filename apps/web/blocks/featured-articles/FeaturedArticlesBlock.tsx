import { FeaturedArticles } from "@ufd/ui/blocks/featured-articles/FeaturedArticles";
import { getFeaturedArticles } from "@/contentful/featured-articles/fetch";
import type { BlockProps } from "../types";

export const FeaturedArticlesBlock = async ({ id }: BlockProps) => {
    const featuredArticles = await getFeaturedArticles(id);
    return featuredArticles && <FeaturedArticles {...featuredArticles} />;
};
