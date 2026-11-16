import type { IValidation } from "contentful-migration";

export const slugValidations: IValidation[] = [
    { unique: true },
    {
        regexp: { pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$" },
        message: "Use lowercase letters, numbers and hyphens only.",
    },
];
