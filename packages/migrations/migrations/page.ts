import type { ComponentMigration } from "../src/types.ts";
import { replaceContactGuestbook } from "./askTheAlien.ts";
import { replaceFeaturedProjects } from "./featuredArticles.ts";
import { deleteGuestbookEntries } from "./guestbook.ts";

export const getPageMigration = (): ComponentMigration => ({
    component: "page",
    migrations: {
        1: (migration) => {
            const page = migration.createContentType("page").name("Page").displayField("title");

            page.createField("title").name("Title").type("Symbol").required(true).localized(true);

            page.createField("slug")
                .name("Slug")
                .type("Symbol")
                .required(true)
                .localized(true)
                .validations([
                    { unique: true },
                    {
                        regexp: { pattern: "^(/|[a-z0-9]+(-[a-z0-9]+)*)$" },
                        message:
                            'Use "/" for the home page, otherwise lowercase letters, numbers and hyphens.',
                    },
                ]);

            page.createField("hero")
                .name("Hero")
                .type("Link")
                .linkType("Entry")
                .validations([{ linkContentType: ["hero"] }]);

            page.createField("blocks")
                .name("Blocks")
                .type("Array")
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [{ linkContentType: ["textBlock", "articleList"] }],
                });

            page.createField("seo")
                .name("SEO")
                .type("Link")
                .linkType("Entry")
                .validations([{ linkContentType: ["seo"] }]);

            page.changeFieldControl("slug", "builtin", "slugEditor", {
                helpText: 'Use "/" for the home page.',
            });
        },
        2: (migration) => {
            migration
                .editContentType("page")
                .editField("blocks")
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [{ linkContentType: ["textBlock", "articleList"] }],
                });
        },
        3: (migration) => {
            migration
                .editContentType("page")
                .editField("blocks")
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [{ linkContentType: ["textBlock", "articleList", "stats"] }],
                });
        },
        4: (migration) => {
            migration
                .editContentType("page")
                .editField("blocks")
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [
                        {
                            linkContentType: [
                                "textBlock",
                                "articleList",
                                "stats",
                                "featuredProjects",
                            ],
                        },
                    ],
                });
        },
        5: (migration) => {
            migration
                .editContentType("page")
                .editField("blocks")
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [
                        {
                            linkContentType: [
                                "textBlock",
                                "articleList",
                                "stats",
                                "featuredProjects",
                                "callToAction",
                            ],
                        },
                    ],
                });
        },
        6: (migration) => {
            migration
                .editContentType("page")
                .editField("blocks")
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [
                        {
                            linkContentType: [
                                "textBlock",
                                "articleList",
                                "stats",
                                "featuredProjects",
                                "callToAction",
                                "timeline",
                            ],
                        },
                    ],
                });
        },
        7: (migration) => {
            migration
                .editContentType("page")
                .editField("blocks")
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [
                        {
                            linkContentType: [
                                "textBlock",
                                "articleList",
                                "stats",
                                "featuredProjects",
                                "callToAction",
                                "timeline",
                                "guestbook",
                            ],
                        },
                    ],
                });
        },
        8: {
            migrate: (migration) => {
                migration
                    .editContentType("page")
                    .editField("blocks")
                    .items({
                        type: "Link",
                        linkType: "Entry",
                        validations: [
                            {
                                linkContentType: [
                                    "textBlock",
                                    "articleList",
                                    "stats",
                                    "featuredArticles",
                                    "callToAction",
                                    "timeline",
                                    "guestbook",
                                ],
                            },
                        ],
                    });
            },

            content: replaceFeaturedProjects,
        },
        9: (migration) => {
            migration.deleteContentType("featuredProjects");
            migration.deleteContentType("project");
        },
        10: (migration) => {
            migration.editContentType("page").name("📄 Page › Page");
        },
        11: (migration) => {
            migration
                .editContentType("page")
                .editField("blocks")
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [
                        {
                            linkContentType: [
                                "textBlock",
                                "articleList",
                                "stats",
                                "featuredArticles",
                                "callToAction",
                                "timeline",
                                "guestbook",
                                "askTheAlien",
                            ],
                        },
                    ],
                });
        },
        12: {
            content: replaceContactGuestbook,
        },
        13: {
            migrate: (migration) => {
                migration
                    .editContentType("page")
                    .editField("blocks")
                    .items({
                        type: "Link",
                        linkType: "Entry",
                        validations: [
                            {
                                linkContentType: [
                                    "textBlock",
                                    "articleList",
                                    "stats",
                                    "featuredArticles",
                                    "callToAction",
                                    "timeline",
                                    "askTheAlien",
                                ],
                            },
                        ],
                    });
            },

            content: deleteGuestbookEntries,
        },
        14: (migration) => {
            migration.deleteContentType("guestbook");
            migration.deleteContentType("sighting");
        },
        15: (migration) => {
            migration
                .editContentType("page")
                .editField("blocks")
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [
                        {
                            linkContentType: [
                                "textBlock",
                                "articleList",
                                "stats",
                                "featuredArticles",
                                "callToAction",
                                "timeline",
                                "askTheAlien",
                                "faq",
                            ],
                        },
                    ],
                });
        },
        16: (migration) => {
            migration
                .editContentType("page")
                .editField("blocks")
                .items({
                    type: "Link",
                    linkType: "Entry",
                    validations: [
                        {
                            linkContentType: [
                                "textBlock",
                                "articleList",
                                "stats",
                                "featuredArticles",
                                "callToAction",
                                "timeline",
                                "askTheAlien",
                                "faq",
                                "missionMap",
                            ],
                        },
                    ],
                });
        },
    },
});
