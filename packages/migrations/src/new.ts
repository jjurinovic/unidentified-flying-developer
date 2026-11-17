import { execFileSync } from "node:child_process";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const MIGRATIONS_DIR = path.join(import.meta.dirname, "..", "migrations");

const toPascalCase = (id: string) => id.charAt(0).toUpperCase() + id.slice(1);

const template = (component: string) => {
    const fn = `get${toPascalCase(component)}Migration`;
    return `import type { ComponentMigration } from "../src/types.ts";

export const ${fn} = (): ComponentMigration => ({
    component: "${component}",
    migrations: {
        1: (migration) => {
            const ${component} = migration
                .createContentType("${component}")
                .name("${toPascalCase(component)}")
                .displayField("title");

            ${component}.createField("title").name("Title").type("Symbol").required(true);
        },
    },
});
`;
};

const main = async () => {
    const component = process.argv[2];

    if (!component || !/^[a-z][a-zA-Z0-9]*$/.test(component)) {
        console.error("Usage: npm run migrate:new -- <contentTypeId>   (camelCase, e.g. blogPost)");
        process.exitCode = 1;
        return;
    }

    const file = path.join(MIGRATIONS_DIR, `${component}.ts`);
    await writeFile(file, template(component), { flag: "wx" });
    execFileSync("prettier", ["--write", "--log-level", "warn", file], { stdio: "inherit" });

    const fn = `get${toPascalCase(component)}Migration`;
    console.log(`Created ${path.relative(process.cwd(), file)}`);
    console.log(`\nNow add it to migrations/index.ts:`);
    console.log(`  import { ${fn} } from "./${component}.ts";`);
    console.log(`  export const migrations = [..., ${fn}()];`);
};

main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
});
