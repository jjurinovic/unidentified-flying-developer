import { ArticleList } from "@ufd/ui/blocks/article-list/ArticleList";
import { getArticleList } from "@/contentful/article-list/fetch";
import type { BlockProps } from "../types";

export const ArticleListBlock = async ({ id }: BlockProps) => {
    const articleList = await getArticleList(id);
    return articleList && <ArticleList {...articleList} />;
};
