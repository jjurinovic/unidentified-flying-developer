import type { Inspect, InspectAttributes } from "@ufd/ui/utils/inspect";

export const inspectFields = <Field extends string>(
    preview: boolean,
    entryId: string,
    fields: Record<Field, string>,
): Inspect<Field> | undefined => {
    if (!preview) {
        return undefined;
    }

    const attributes = (fieldId: string): InspectAttributes => ({
        "data-contentful-entry-id": entryId,
        "data-contentful-field-id": fieldId,
    });

    return Object.fromEntries(
        Object.entries<string>(fields).map(([key, fieldId]) => [key, attributes(fieldId)]),
    ) as Inspect<Field>;
};
