import type { Inspect } from "../../../utils/inspect";
import {
    FeaturedArticleCard,
    type FeaturedArticleCardProps,
} from "./featured-article-card/FeaturedArticleCard";
import styles from "./FeaturedArticles.module.scss";

export interface FeaturedArticlesProps {
    title?: string;
    articles: FeaturedArticleCardProps[];
    inspect?: Inspect<"title">;
}

const sizesFor = (index: number, count: number) => {
    if (count === 1) {
        return "100vw";
    }
    return index === 0 ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw";
};

export const FeaturedArticles = ({ title, articles, inspect }: FeaturedArticlesProps) => (
    <section className={styles.featuredArticles}>
        {title && (
            <h2 className={styles.title} {...inspect?.title}>
                {title}
            </h2>
        )}
        <div className={styles.grid}>
            {articles.map((article, index) => (
                <FeaturedArticleCard
                    key={article.href}
                    {...article}
                    sizes={sizesFor(index, articles.length)}
                />
            ))}
        </div>
    </section>
);
