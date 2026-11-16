import type { ComponentMigration } from "../src/types.ts";
import { imageValidations } from "./shared.ts";

export function getHeroMigration(): ComponentMigration {
    return {
        component: "hero",
        migrations: {
            1: (migration) => {
                const hero = migration
                    .createContentType("hero")
                    .name("Hero")
                    .displayField("internalName");

                hero.createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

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
        },
    };
}
