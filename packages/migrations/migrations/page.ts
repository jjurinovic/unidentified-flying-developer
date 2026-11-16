import type { ComponentMigration } from "../src/types.ts";
import { slugValidations } from "./shared.ts";

export function getPageMigration(): ComponentMigration {
    return {
        component: "page",
        migrations: {
            1: (migration) => {
                const page = migration.createContentType("page").name("Page").displayField("title");

                page.createField("title")
                    .name("Title")
                    .type("Symbol")
                    .required(true)
                    .localized(true);

                page.createField("slug")
                    .name("Slug")
                    .type("Symbol")
                    .required(true)
                    .localized(true)
                    .validations(slugValidations);

                page.createField("seo")
                    .name("SEO")
                    .type("Link")
                    .linkType("Entry")
                    .validations([{ linkContentType: ["seo"] }]);

                page.createField("blocks")
                    .name("Blocks")
                    .type("Array")
                    .items({
                        type: "Link",
                        linkType: "Entry",
                        validations: [
                            {
                                linkContentType: [
                                    "hero",
                                    "stats",
                                    "serviceGrid",
                                    "timeline",
                                    "faq",
                                    "richTextSection",
                                    "poll",
                                    "guestbook",
                                    "contactForm",
                                ],
                            },
                        ],
                    });

                page.changeFieldControl("slug", "builtin", "slugEditor");
            },
        },
    };
}
