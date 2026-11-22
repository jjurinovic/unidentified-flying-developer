import { runMigration, type MigrationFunction } from "contentful-migration";
import { migrations } from "../migrations/index.ts";
import { createClient, type ContentfulClient } from "./client.ts";
import { loadConfig, type ContentfulConfig } from "./config.ts";
import type {
    ComponentMigration,
    ContentMigration,
    MigrationStep,
    SchemaMigration,
} from "./types.ts";

const LOG_CONTENT_TYPE = "migrationLog";

const args = new Set(process.argv.slice(2));
const statusOnly = args.has("--status");
const skipConfirmation = args.has("--yes") || args.has("-y");

interface PlannedStep {
    id: string;
    migrate?: SchemaMigration;
    content?: ContentMigration;
}

const normalizeStep = (step: MigrationStep): Omit<PlannedStep, "id"> =>
    typeof step === "function" ? { migrate: step } : step;

const planSteps = (components: ComponentMigration[]): PlannedStep[] => {
    const seen = new Set<string>();

    return components.flatMap(({ component, migrations: steps }) => {
        if (seen.has(component)) {
            throw new Error(
                `Component "${component}" is listed more than once in migrations/index.ts.`,
            );
        }
        seen.add(component);

        return Object.entries(steps)
            .map(([key, step]) => {
                const version = Number(key);

                if (!Number.isInteger(version) || version < 1) {
                    throw new Error(
                        `"${component}" has invalid migration key "${key}". Use 1, 2, 3...`,
                    );
                }
                return { version, step };
            })
            .sort((a, b) => a.version - b.version)
            .map(({ version, step }) => ({
                id: `${component}:${version}`,
                ...normalizeStep(step),
            }));
    });
};

const applySchema = async (
    config: ContentfulConfig,
    migrationFunction: MigrationFunction,
    yes: boolean,
): Promise<boolean> => {
    const result: unknown = await runMigration({
        migrationFunction,
        spaceId: config.spaceId,
        environmentId: config.environment,
        accessToken: config.token,
        yes,
    });
    // runMigration resolves with undefined when the plan is declined.
    return result !== undefined;
};

const ensureLogContentType = async (config: ContentfulConfig, client: ContentfulClient) => {
    if (await client.hasContentType(LOG_CONTENT_TYPE)) {
        return;
    }

    console.log(`Creating "${LOG_CONTENT_TYPE}" content type to track applied migrations.\n`);
    await applySchema(
        config,
        (migration) => {
            const log = migration
                .createContentType(LOG_CONTENT_TYPE)
                .name("Migration log")
                .description("Created by @ufd/migrations. Do not edit.")
                .displayField("name");
            log.createField("name").name("Name").type("Symbol").required(true);
            log.createField("appliedAt").name("Applied at").type("Date").required(true);
        },
        true,
    );
};

const getApplied = async (client: ContentfulClient): Promise<Set<string>> => {
    if (!(await client.hasContentType(LOG_CONTENT_TYPE))) {
        return new Set();
    }

    const locale = await client.getDefaultLocale();
    const { items } = await client.getEntries({
        content_type: LOG_CONTENT_TYPE,
        limit: "1000",
    });

    return new Set(items.map((entry) => String(entry.fields.name?.[locale])));
};

const main = async () => {
    const steps = planSteps(migrations);
    const config = loadConfig();
    const client = createClient(config);

    console.log(`Space: ${config.spaceId}  Environment: ${config.environment}\n`);

    const applied = await getApplied(client);
    const pending = steps.filter((step) => !applied.has(step.id));

    if (statusOnly) {
        if (steps.length === 0) {
            console.log("No migrations in migrations/index.ts.");
        }
        for (const step of steps) {
            console.log(`${applied.has(step.id) ? "[x]" : "[ ]"} ${step.id}`);
        }
        console.log(`\n${pending.length} pending.`);
        return;
    }

    if (pending.length === 0) {
        console.log("Nothing to migrate.");
        return;
    }

    await ensureLogContentType(config, client);

    for (const step of pending) {
        console.log(`\n→ ${step.id}`);

        if (step.migrate) {
            const accepted = await applySchema(config, step.migrate, skipConfirmation);

            if (!accepted) {
                console.log(`\nStopped at ${step.id}. Later migrations were not run.`);
                process.exitCode = 1;
                return;
            }
        }

        if (step.content) {
            await step.content(client);
        }

        await client.createEntry(LOG_CONTENT_TYPE, {
            name: step.id,
            appliedAt: new Date().toISOString(),
        });
        console.log(`✓ ${step.id}`);
    }

    console.log(`\nApplied ${pending.length} migration(s).`);
};

main().catch((error: unknown) => {
    console.error(`\n✗ ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
});
