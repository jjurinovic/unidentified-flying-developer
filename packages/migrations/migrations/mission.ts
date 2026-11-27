import type { ComponentMigration } from "../src/types.ts";
import {
    focalImageValidations,
    kebabCaseSlugPattern,
    richTextValidations,
    richTextWithTablesValidations,
} from "./shared.ts";

export const getMissionMigration = (): ComponentMigration => ({
    component: "mission",
    migrations: {
        1: (migration) => {
            const mission = migration
                .createContentType("mission")
                .name("📄 Page › Mission")
                .description("A made-up mission, shown as a planet on a mission map.")
                .displayField("title");

            mission
                .createField("title")
                .name("Title")
                .type("Symbol")
                .required(true)
                .localized(true);

            mission
                .createField("slug")
                .name("Slug")
                .type("Symbol")
                .required(true)
                .localized(true)
                .validations([{ unique: true }, { regexp: { pattern: kebabCaseSlugPattern } }]);

            mission
                .createField("summary")
                .name("Summary")
                .type("Text")
                .required(true)
                .localized(true)
                .validations([{ size: { max: 160 } }]);

            mission
                .createField("body")
                .name("Mission report")
                .type("RichText")
                .localized(true)
                .validations(richTextValidations);

            mission
                .createField("status")
                .name("Status")
                .type("Symbol")
                .required(true)
                .validations([{ in: ["completed", "in-orbit", "crashed"] }]);

            mission
                .createField("planetType")
                .name("Planet type")
                .type("Symbol")
                .required(true)
                .validations([{ in: ["rocky", "gas", "ice", "ringed"] }]);

            mission
                .createField("cover")
                .name("Cover image")
                .type("Link")
                .linkType("Entry")
                .validations(focalImageValidations);

            mission
                .createField("seo")
                .name("SEO")
                .type("Link")
                .linkType("Entry")
                .validations([{ linkContentType: ["seo"] }]);

            mission.changeFieldControl("slug", "builtin", "slugEditor");
            mission.changeFieldControl("summary", "builtin", "multipleLine", {
                helpText: "One funny sentence. Shown on the planet tooltip and in the modal.",
            });
            mission.changeFieldControl("status", "builtin", "dropdown", {
                helpText: "Crashed planets tilt and smoke on the map.",
            });
            mission.changeFieldControl("planetType", "builtin", "dropdown", {
                helpText: "Only changes how the planet looks.",
            });
        },
        2: (migration) => {
            migration
                .editContentType("mission")
                .editField("body")
                .validations(richTextWithTablesValidations);
        },
    },
});
