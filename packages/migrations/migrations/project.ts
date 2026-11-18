import type { ComponentMigration } from "../src/types.ts";
import { focalImageValidations } from "./shared.ts";

export const getProjectMigration = (): ComponentMigration => ({
    component: "project",
    migrations: {
        1: (migration) => {
            const project = migration
                .createContentType("project")
                .name("Project")
                .description("A piece of work shown in a featured projects block.")
                .displayField("title");

            project
                .createField("title")
                .name("Title")
                .type("Symbol")
                .required(true)
                .localized(true);

            project
                .createField("summary")
                .name("Summary")
                .type("Text")
                .localized(true)
                .validations([{ size: { max: 160 } }]);

            project
                .createField("image")
                .name("Image")
                .type("Link")
                .linkType("Entry")
                .validations(focalImageValidations);

            project
                .createField("tags")
                .name("Tags")
                .type("Array")
                .validations([{ size: { max: 4 } }])
                .items({ type: "Symbol", validations: [{ size: { max: 20 } }] });

            project
                .createField("url")
                .name("URL")
                .type("Symbol")
                .validations([{ regexp: { pattern: "^https?://\\S+$" } }]);

            project.changeFieldControl("tags", "builtin", "tagEditor", {
                helpText: "Up to four, e.g. the stack: Next.js, Contentful.",
            });
            project.changeFieldControl("url", "builtin", "urlEditor", {
                helpText: "Live site or repository. Opens in a new tab.",
            });
        },
    },
});
