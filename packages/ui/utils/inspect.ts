export type InspectAttributes = Readonly<Record<`data-${string}`, string>>;

export type Inspect<Field extends string> = Partial<Record<Field, InspectAttributes>>;
