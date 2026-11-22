import { link, type ContentfulClient, type Entry } from "../src/client.ts";
import type { ComponentMigration } from "../src/types.ts";

type Links = { sys: { id: string } }[];

export const getFeaturedArticlesMigration = (): ComponentMigration => ({
    component: "featuredArticles",
    migrations: {
        1: (migration) => {
            const featuredArticles = migration
                .createContentType("featuredArticles")
                .name("Featured articles")
                .description("One big and up to two smaller article cards.")
                .displayField("internalName");

            featuredArticles
                .createField("internalName")
                .name("Internal name")
                .type("Symbol")
                .required(true);

            featuredArticles.createField("title").name("Title").type("Symbol").localized(true);

            featuredArticles
                .createField("articles")
                .name("Articles")
                .type("Array")
                .required(true)
                .validations([{ size: { min: 1, max: 3 } }])
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [{ linkContentType: ["article"] }],
                });

            featuredArticles.changeFieldControl("articles", "builtin", "entryLinksEditor", {
                helpText: "The first article is shown big.",
            });
        },
        2: (migration) => {
            migration.editContentType("featuredArticles").name("🧱 Block › Featured articles");
        },
    },
});

export const replaceFeaturedProjects = async (client: ContentfulClient) => {
    const locale = await client.getDefaultLocale();

    const { items: articles } = await client.getEntries({
        content_type: "article",
        order: "-fields.publishedAt",
        limit: "100",
    });
    const latestArticles = articles
        .filter((article) => article.sys.publishedVersion)
        .slice(0, 3)
        .map((article) => link(article.sys.id));

    const { items: oldBlocks } = await client.getEntries({
        content_type: "featuredProjects",
        limit: "1000",
    });
    const replacements = new Map<string, string>();

    for (const oldBlock of oldBlocks) {
        const block = await client.createEntry(
            "featuredArticles",
            {
                internalName: oldBlock.fields.internalName?.[locale],
                title: oldBlock.fields.title?.[locale],
                articles: latestArticles,
            },
            { publish: Boolean(oldBlock.sys.publishedVersion) && latestArticles.length > 0 },
        );
        replacements.set(oldBlock.sys.id, block.sys.id);
        console.log(`  featuredProjects ${oldBlock.sys.id} → featuredArticles ${block.sys.id}`);
    }

    const { items: pages } = await client.getEntries({ content_type: "page", limit: "1000" });

    for (const page of pages) {
        const blocks = (page.fields.blocks ?? {}) as Record<string, Links>;
        const replacedBlocks = Object.fromEntries(
            Object.entries(blocks).map(([pageLocale, links]) => [
                pageLocale,
                links.map((blockLink) => {
                    const replacement = replacements.get(blockLink.sys.id);
                    return replacement ? link(replacement) : blockLink;
                }),
            ]),
        );

        if (JSON.stringify(replacedBlocks) === JSON.stringify(blocks)) {
            continue;
        }

        const wasPublished = page.sys.publishedVersion === page.sys.version - 1;
        const updated = await client.request<Entry>("PUT", `/entries/${page.sys.id}`, {
            body: { fields: { ...page.fields, blocks: replacedBlocks } },
            headers: { "X-Contentful-Version": String(page.sys.version) },
        });

        if (wasPublished) {
            await client.publishEntry(updated);
        }
        console.log(`  page ${page.sys.id}: featured projects → featured articles`);
    }

    const { items: projects } = await client.getEntries({ content_type: "project", limit: "1000" });

    for (const entry of [...oldBlocks, ...projects]) {
        await client.deleteEntry(entry.sys.id);
        console.log(`  deleted ${entry.sys.contentType.sys.id} ${entry.sys.id}`);
    }
};
