import { link, type ContentfulClient, type Entry } from "../src/client.ts";
import type { ComponentMigration } from "../src/types.ts";

const CONTACT_BLOCK_ID = "askTheAlienContact";

type Links = ReturnType<typeof link>[];

export const getAskTheAlienMigration = (): ComponentMigration => ({
    component: "askTheAlien",
    migrations: {
        1: (migration) => {
            const askTheAlien = migration
                .createContentType("askTheAlien")
                .name("🧱 Block › Ask the alien")
                .description("A form for visitor questions and the answered questions below it.")
                .displayField("internalName");

            askTheAlien
                .createField("internalName")
                .name("Internal name")
                .type("Symbol")
                .required(true);

            askTheAlien.createField("title").name("Title").type("Symbol").localized(true);

            askTheAlien
                .createField("intro")
                .name("Intro")
                .type("Text")
                .localized(true)
                .validations([{ size: { max: 280 } }]);

            askTheAlien
                .createField("limit")
                .name("Limit")
                .type("Integer")
                .validations([{ range: { min: 1, max: 100 } }]);

            askTheAlien.changeFieldControl("limit", "builtin", "numberEditor", {
                helpText: "How many answered questions to show. Defaults to 24.",
            });
        },
    },
});

export const replaceContactGuestbook = async (client: ContentfulClient) => {
    const locale = await client.getDefaultLocale();
    const { items: pages } = await client.getEntries({
        content_type: "page",
        [`fields.slug.${locale}`]: "contact",
        limit: "1",
    });
    const page = pages[0];

    if (!page) {
        console.log("  no contact page, skipped");
        return;
    }

    await client.upsertEntry(CONTACT_BLOCK_ID, "askTheAlien", {
        internalName: "Contact: ask the alien",
        title: "Ask the alien",
        intro: "A project, a job, or something you always wanted to ask a developer from another planet? Send it over. Answered questions appear in the log.",
        limit: 24,
    });

    const { items: guestbooks } = await client.getEntries({
        content_type: "guestbook",
        limit: "1000",
    });
    const guestbookIds = new Set(guestbooks.map((entry) => entry.sys.id));
    const blocks = (page.fields.blocks ?? {}) as Record<string, Links>;
    const replacedBlocks = Object.fromEntries(
        Object.entries(blocks).map(([pageLocale, links]) => [
            pageLocale,
            links.map((blockLink) =>
                guestbookIds.has(blockLink.sys.id) ? link(CONTACT_BLOCK_ID) : blockLink,
            ),
        ]),
    );

    if (JSON.stringify(replacedBlocks) === JSON.stringify(blocks)) {
        console.log("  contact page has no guestbook, skipped");
        return;
    }

    const wasPublished = page.sys.publishedVersion === page.sys.version - 1;
    const updated = await client.request<Entry>("PUT", `/entries/${page.sys.id}`, {
        body: { fields: { ...page.fields, blocks: replacedBlocks } },
        headers: { "X-Contentful-Version": String(page.sys.version) },
    });

    if (wasPublished) {
        await client.publishEntry(updated);
    }
    console.log(`  page ${page.sys.id}: guestbook → ask the alien`);
};
