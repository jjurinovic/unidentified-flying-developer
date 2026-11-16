import type { MigrationFunction } from "contentful-migration";
import type { ContentfulClient } from "./client.ts";

export type SchemaMigration = MigrationFunction;

export type ContentMigration = (client: ContentfulClient) => Promise<void>;

export type MigrationStep =
    SchemaMigration | { migrate?: SchemaMigration; content?: ContentMigration };

export interface ComponentMigration {
    component: string;
    migrations: Record<number, MigrationStep>;
}
