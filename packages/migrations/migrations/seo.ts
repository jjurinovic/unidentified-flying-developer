import type { ComponentMigration } from "../src/types.ts";
import { imageValidations } from "./shared.ts";

export function getSeoMigration(): ComponentMigration {
    return {
        component: "seo",
        migrations: {
            1: (migration) => {
                const seo = migration
                    .createContentType("seo")
                    .name("SEO")
                    .displayField("internalName");

                seo.createField("internalName").name("Internal name").type("Symbol").required(true);

                seo.createField("metaTitle")
                    .name("Meta title")
                    .type("Symbol")
                    .localized(true)
                    .validations([{ size: { max: 60 } }]);

                seo.createField("metaDescription")
                    .name("Meta description")
                    .type("Symbol")
                    .localized(true)
                    .validations([{ size: { max: 160 } }]);

                seo.createField("ogImage")
                    .name("OG image")
                    .type("Link")
                    .linkType("Asset")
                    .validations(imageValidations);

                seo.createField("noIndex").name("No index").type("Boolean");
            },
        },
    };
}
