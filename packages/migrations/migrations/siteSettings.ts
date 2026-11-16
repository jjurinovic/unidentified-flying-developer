import type { ComponentMigration } from "../src/types.ts";
import { imageValidations } from "./shared.ts";

export function getSiteSettingsMigration(): ComponentMigration {
    return {
        component: "siteSettings",
        migrations: {
            1: (migration) => {
                const siteSettings = migration
                    .createContentType("siteSettings")
                    .name("Site settings")
                    .displayField("internalName");

                siteSettings
                    .createField("internalName")
                    .name("Internal name")
                    .type("Symbol")
                    .required(true);

                siteSettings
                    .createField("siteName")
                    .name("Site name")
                    .type("Symbol")
                    .required(true)
                    .localized(true);

                siteSettings
                    .createField("logo")
                    .name("Logo")
                    .type("Link")
                    .linkType("Asset")
                    .validations(imageValidations);

                siteSettings
                    .createField("defaultSeo")
                    .name("Default SEO")
                    .type("Link")
                    .linkType("Entry")
                    .validations([{ linkContentType: ["seo"] }]);

                siteSettings
                    .createField("navigation")
                    .name("Navigation")
                    .type("Link")
                    .linkType("Entry")
                    .validations([{ linkContentType: ["navigation"] }]);

                siteSettings
                    .createField("footerLinks")
                    .name("Footer links")
                    .type("Array")
                    .items({
                        type: "Link",
                        linkType: "Entry",
                        validations: [{ linkContentType: ["link"] }],
                    });

                siteSettings
                    .createField("socialLinks")
                    .name("Social links")
                    .type("Array")
                    .items({
                        type: "Link",
                        linkType: "Entry",
                        validations: [{ linkContentType: ["link"] }],
                    });
            },
        },
    };
}
