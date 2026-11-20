import type { ComponentMigration } from "../src/types.ts";
import { focalImageValidations, moveAssetToFocalImage } from "./shared.ts";

export const getSeoMigration = (): ComponentMigration => ({
    component: "seo",
    migrations: {
        1: (migration) => {
            const seo = migration
                .createContentType("seo")
                .name("SEO")
                .description(
                    "Meta tags and link previews. Empty fields fall back to the site defaults.",
                )
                .displayField("internalName");

            seo.createField("internalName").name("Internal name").type("Symbol").required(true);

            seo.createField("title")
                .name("Title")
                .type("Symbol")
                .localized(true)
                .validations([{ size: { max: 60 } }]);

            seo.createField("description")
                .name("Description")
                .type("Symbol")
                .localized(true)
                .validations([{ size: { max: 160 } }]);

            seo.createField("image")
                .name("Share image")
                .type("Link")
                .linkType("Asset")
                .validations([{ linkMimetypeGroup: ["image"] }]);

            seo.createField("noIndex").name("Hide from search engines").type("Boolean");

            seo.changeFieldControl("title", "builtin", "singleLine", {
                helpText:
                    "Shown in the browser tab and search results. Defaults to the page title.",
            });
            seo.changeFieldControl("image", "builtin", "assetLinkEditor", {
                helpText: "Shown when the link is shared. 1200 × 630 px works best.",
            });
        },
        2: {
            migrate: (migration) => {
                const seo = migration.editContentType("seo");

                seo.createField("shareImage")
                    .name("Share image")
                    .type("Link")
                    .linkType("Entry")
                    .validations(focalImageValidations);

                seo.moveField("shareImage").afterField("image");
                seo.changeFieldControl("shareImage", "builtin", "entryLinkEditor", {
                    helpText: "Shown when the link is shared. 1200 × 630 px works best.",
                });
            },

            content: (client) =>
                moveAssetToFocalImage(client, {
                    contentType: "seo",
                    from: "image",
                    to: "shareImage",
                }),
        },
        3: (migration) => {
            migration.editContentType("seo").deleteField("image");
        },
        4: (migration) => {
            migration.editContentType("seo").name("⚙️ Settings › SEO");
        },
    },
});
