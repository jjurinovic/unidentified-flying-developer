import { ArticleCard, type ArticleCardProps } from "../article-card/ArticleCard";
import styles from "./ArticleList.module.scss";

export interface ArticleListProps {
    title?: string;
    articles: ArticleCardProps[];
}

export const ArticleList = ({ title, articles }: ArticleListProps) => (
    <section className={styles.articleList}>
        {title && <h2 className={styles.title}>{title}</h2>}
        {articles.length > 0 ? (
            <div className={styles.grid}>
                {articles.map((article) => (
                    <ArticleCard key={article.href} {...article} />
                ))}
            </div>
        ) : (
            <p className={styles.empty}>
                No articles yet. The developer is presumably still in orbit.
            </p>
        )}
    </section>
);
