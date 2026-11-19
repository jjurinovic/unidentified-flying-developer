import { ArticleCard, type ArticleCardProps } from "../../primitives/article-card/ArticleCard";
import { ArticleFilter, type CategoryFilter } from "./article-filter/ArticleFilter";
import styles from "./ArticleList.module.scss";

export interface ArticleListProps {
    title?: string;
    articles: ArticleCardProps[];
    filters?: CategoryFilter[];
}

export const ArticleList = ({ title, articles, filters = [] }: ArticleListProps) => (
    <section className={styles.articleList}>
        {title && <h2 className={styles.title}>{title}</h2>}
        {articles.length === 0 ? (
            <p className={styles.empty}>
                No articles yet. The developer is presumably still in orbit.
            </p>
        ) : filters.length > 1 ? (
            <ArticleFilter articles={articles} filters={filters} />
        ) : (
            <div className={styles.grid}>
                {articles.map((article) => (
                    <ArticleCard key={article.href} {...article} />
                ))}
            </div>
        )}
    </section>
);
