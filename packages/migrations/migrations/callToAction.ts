import type { ComponentMigration } from "../src/types.ts";

export const getCallToActionMigration = (): ComponentMigration => ({
    component: "callToAction",
    migrations: {
        1: (migration) => {
            const callToAction = migration
                .createContentType("callToAction")
                .name("Call to action")
                .description("A closing banner with a headline and one button.")
                .displayField("internalName");

            callToAction
                .createField("internalName")
                .name("Internal name")
                .type("Symbol")
                .required(true);

            callToAction.createField("eyebrow").name("Eyebrow").type("Symbol").localized(true);

            callToAction
                .createField("headline")
                .name("Headline")
                .type("Symbol")
                .required(true)
                .localized(true);

            callToAction
                .createField("text")
                .name("Text")
                .type("Text")
                .localized(true)
                .validations([{ size: { max: 200 } }]);

            callToAction
                .createField("buttonLabel")
                .name("Button label")
                .type("Symbol")
                .localized(true);

            callToAction
                .createField("buttonTarget")
                .name("Button target")
                .type("Link")
                .linkType("Entry")
                .validations([{ linkContentType: ["page", "article"] }]);

            callToAction
                .createField("buttonUrl")
                .name("Button URL")
                .type("Symbol")
                .validations([{ regexp: { pattern: "^(https?://|mailto:)\\S+$" } }]);

            callToAction.changeFieldControl("eyebrow", "builtin", "singleLine", {
                helpText: 'Small label above the headline, e.g. "Make contact".',
            });
            callToAction.changeFieldControl("buttonTarget", "builtin", "entryLinkEditor", {
                helpText: "The button is shown when a label and a target or URL are set.",
            });
            callToAction.changeFieldControl("buttonUrl", "builtin", "urlEditor", {
                helpText: "Used when no target is set, e.g. mailto:hello@example.com.",
            });
        },
        2: (migration) => {
            migration.editContentType("callToAction").name("🧱 Block › Call to action");
        },
    },
});
