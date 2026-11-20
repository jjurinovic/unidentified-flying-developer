import type { ComponentMigration } from "../src/types.ts";
import { imageValidations, focalImageValidations, moveAssetToFocalImage } from "./shared.ts";

export const getHeroMigration = (): ComponentMigration => ({
    component: "hero",
    migrations: {
        1: (migration) => {
            const hero = migration
                .createContentType("hero")
                .name("Hero")
                .displayField("internalName");

            hero.createField("internalName").name("Internal name").type("Symbol").required(true);

            hero.createField("headline")
                .name("Headline")
                .type("Symbol")
                .required(true)
                .localized(true);

            hero.createField("subline").name("Subline").type("Symbol").localized(true);

            hero.createField("image")
                .name("Image")
                .type("Link")
                .linkType("Asset")
                .validations(imageValidations);

            hero.createField("ctaLabel").name("Button label").type("Symbol").localized(true);

            hero.createField("ctaTarget")
                .name("Button target")
                .type("Link")
                .linkType("Entry")
                .validations([{ linkContentType: ["page", "article"] }]);

            hero.changeFieldControl("ctaTarget", "builtin", "entryLinkEditor", {
                helpText: "The button is shown only when both label and target are set.",
            });
        },
        2: {
            migrate: (migration) => {
                const hero = migration.editContentType("hero");

                hero.createField("backgroundImage")
                    .name("Background image")
                    .type("Link")
                    .linkType("Entry")
                    .validations(focalImageValidations);

                hero.moveField("backgroundImage").afterField("image");
                hero.changeFieldControl("backgroundImage", "builtin", "entryLinkEditor", {
                    helpText: "The important part of the image stays visible on every screen size.",
                });
            },

            content: (client) =>
                moveAssetToFocalImage(client, {
                    contentType: "hero",
                    from: "image",
                    to: "backgroundImage",
                }),
        },
        3: (migration) => {
            migration.editContentType("hero").deleteField("image");
        },
        4: (migration) => {
            migration.editContentType("hero").name("🧱 Block › Hero");
        },
        5: (migration) => {
            const hero = migration.editContentType("hero");

            hero.createField("character")
                .name("Character")
                .type("Link")
                .linkType("Asset")
                .validations(imageValidations);

            hero.moveField("character").afterField("backgroundImage");
            hero.changeFieldControl("character", "builtin", "assetLinkEditor", {
                helpText:
                    "A cut-out with a transparent background (PNG or WebP). When set, it is shown over an animated space scene instead of the background image.",
            });
        },
    },
});
