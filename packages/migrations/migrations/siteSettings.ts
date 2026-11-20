import type { ComponentMigration } from "../src/types.ts";

export const SITE_SETTINGS_ENTRY_ID = "siteSettings";

export const getSiteSettingsMigration = (): ComponentMigration => ({
    component: "siteSettings",
    migrations: {
        1: {
            migrate: (migration) => {
                const siteSettings = migration
                    .createContentType("siteSettings")
                    .name("Site settings")
                    .description("Singleton. Edit the existing entry, do not create new ones.")
                    .displayField("siteName");

                siteSettings
                    .createField("siteName")
                    .name("Site name")
                    .type("Symbol")
                    .required(true);

                siteSettings.createField("tagline").name("Tagline").type("Symbol").localized(true);

                siteSettings
                    .createField("defaultSeo")
                    .name("Default SEO")
                    .type("Link")
                    .linkType("Entry")
                    .validations([{ linkContentType: ["seo"] }]);

                siteSettings
                    .createField("mainNavigation")
                    .name("Main navigation")
                    .type("Array")
                    .items({
                        type: "Link",
                        linkType: "Entry",
                        validations: [{ linkContentType: ["page"] }],
                    });

                siteSettings
                    .createField("footerNote")
                    .name("Footer note")
                    .type("Symbol")
                    .localized(true);

                siteSettings.changeFieldControl("mainNavigation", "builtin", "entryLinksEditor", {
                    helpText:
                        "Pages shown in the header, in this order. Labels come from page titles.",
                });
            },

            content: async (client) => {
                await client.upsertEntry(
                    SITE_SETTINGS_ENTRY_ID,
                    "siteSettings",
                    {
                        siteName: "Unidentified Flying Developer",
                        tagline: "Frequently sighted in production. Never confirmed.",
                        footerNote: "No developers were harmed in the making of this site.",
                    },
                    { publish: false },
                );
            },
        },
        2: (migration) => {
            const siteSettings = migration.editContentType("siteSettings");

            siteSettings
                .createField("socialLinks")
                .name("Social links")
                .type("Array")
                .validations([{ size: { max: 6 } }])
                .items({
                    type: "Symbol",
                    validations: [{ regexp: { pattern: "^https://\\S+$" } }],
                });

            siteSettings.moveField("socialLinks").afterField("footerNote");
            siteSettings.changeFieldControl("socialLinks", "builtin", "listInput", {
                helpText:
                    "Profile URLs shown in the footer, comma separated. Labels come from the domain.",
            });
        },
        3: (migration) => {
            migration.editContentType("siteSettings").name("⚙️ Settings › Site settings");
        },
    },
});
