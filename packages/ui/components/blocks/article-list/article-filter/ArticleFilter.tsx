"use client";

import { useState } from "react";
import { ArticleCard, type ArticleCardProps } from "../../../primitives/article-card/ArticleCard";
import styles from "./ArticleFilter.module.scss";

export interface CategoryFilter {
    name: string;
    slug: string;
}

interface ArticleFilterProps {
    articles: ArticleCardProps[];
    filters: CategoryFilter[];
}

export const ArticleFilter = ({ articles, filters }: ArticleFilterProps) => {
    const [active, setActive] = useState<string | null>(null);
    const visible = active
        ? articles.filter((article) => article.category?.slug === active)
        : articles;

    const countFor = (slug: string) =>
        articles.filter((article) => article.category?.slug === slug).length;

    const chip = (slug: string | null, name: string, count: number) => (
        <li key={slug ?? "all"}>
            <button
                type="button"
                className={styles.chip}
                aria-pressed={active === slug}
                onClick={() => setActive(slug)}
            >
                {name}
                <span className={styles.count}>{count}</span>
            </button>
        </li>
    );

    return (
        <>
            <ul className={styles.chips} aria-label="Filter by category">
                {chip(null, "All", articles.length)}
                {filters.map((filter) => chip(filter.slug, filter.name, countFor(filter.slug)))}
            </ul>
            <p className={styles.status} aria-live="polite">
                {visible.length} {visible.length === 1 ? "sighting" : "sightings"}
            </p>
            <div className={styles.grid}>
                {visible.map((article) => (
                    <ArticleCard key={article.href} {...article} />
                ))}
            </div>
        </>
    );
};
