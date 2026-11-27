"use client";

import { useEffect, useRef, useState } from "react";
import { ArticleCard, type ArticleCardProps } from "../../../primitives/article-card/ArticleCard";
import { Button } from "../../../primitives/button/Button";
import styles from "./ArticleFilter.module.scss";

export interface CategoryFilter {
    name: string;
    slug: string;
}

interface ArticleFilterProps {
    articles: ArticleCardProps[];
    filters: CategoryFilter[];
    pageSize?: number;
}

const noun = (count: number) => (count === 1 ? "sighting" : "sightings");
const sightings = (count: number) => `${count} ${noun(count)}`;

export const ArticleFilter = ({ articles, filters, pageSize }: ArticleFilterProps) => {
    const [active, setActive] = useState<string | null>(null);
    const [shown, setShown] = useState(pageSize ?? articles.length);
    const gridRef = useRef<HTMLDivElement>(null);
    const focusIndex = useRef<number | null>(null);

    const visible = active
        ? articles.filter((article) => article.category?.slug === active)
        : articles;
    const limit = pageSize ? shown : visible.length;
    const remaining = Math.max(visible.length - limit, 0);
    const next = pageSize ? Math.min(pageSize, remaining) : 0;

    useEffect(() => {
        if (focusIndex.current === null) {
            return;
        }
        gridRef.current?.children[focusIndex.current]?.querySelector("a")?.focus();
        focusIndex.current = null;
    }, [shown]);

    const countFor = (slug: string) =>
        articles.filter((article) => article.category?.slug === slug).length;

    const selectFilter = (slug: string | null) => {
        setActive(slug);
        setShown(pageSize ?? articles.length);
    };

    const showMore = () => {
        focusIndex.current = limit;
        setShown(limit + next);
    };

    const chip = (slug: string | null, name: string, count: number) => (
        <li key={slug ?? "all"}>
            <button
                type="button"
                className={styles.chip}
                aria-pressed={active === slug}
                onClick={() => selectFilter(slug)}
            >
                {name}
                <span className={styles.count}>{count}</span>
            </button>
        </li>
    );

    return (
        <>
            {filters.length > 1 && (
                <ul className={styles.chips} aria-label="Filter by category">
                    {chip(null, "All", articles.length)}
                    {filters.map((filter) => chip(filter.slug, filter.name, countFor(filter.slug)))}
                </ul>
            )}
            <p className={styles.status} aria-live="polite">
                {remaining > 0
                    ? `Showing ${limit} of ${sightings(visible.length)}`
                    : sightings(visible.length)}
            </p>
            <div className={styles.grid} ref={gridRef}>
                {visible.map((article, index) => (
                    <ArticleCard
                        key={article.href}
                        {...article}
                        hidden={index >= limit}
                        preload={index === 0}
                    />
                ))}
            </div>
            {remaining > 0 && (
                <div className={styles.more}>
                    <Button variant="ghost" onClick={showMore}>
                        Show {next} more {noun(next)}
                    </Button>
                </div>
            )}
        </>
    );
};
