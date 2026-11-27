import type { Inspect } from "../../../utils/inspect";
import { ArticleCard, type ArticleCardProps } from "../../primitives/article-card/ArticleCard";
import { ArticleFilter, type CategoryFilter } from "./article-filter/ArticleFilter";
import styles from "./ArticleList.module.scss";

export interface ArticleListProps {
    title?: string;
    articles: ArticleCardProps[];
    filters?: CategoryFilter[];
    pageSize?: number;
    inspect?: Inspect<"title">;
}

export const ArticleList = ({
    title,
    articles,
    filters = [],
    pageSize,
    inspect,
}: ArticleListProps) => (
    <section className={styles.articleList}>
        <h2 className={title ? styles.title : styles.hiddenTitle} {...inspect?.title}>
            {title ?? "Articles"}
        </h2>
        {articles.length === 0 ? (
            <p className={styles.empty}>
                No articles yet. The developer is presumably still in orbit.
            </p>
        ) : filters.length > 1 || (pageSize && pageSize < articles.length) ? (
            <ArticleFilter articles={articles} filters={filters} pageSize={pageSize} />
        ) : (
            <div className={styles.grid}>
                {articles.map((article, index) => (
                    <ArticleCard key={article.href} {...article} preload={index === 0} />
                ))}
            </div>
        )}
    </section>
);
