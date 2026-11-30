import { createClient, type Entry } from "./client.ts";
import { loadConfig } from "./config.ts";

const MAX_AGE_DAYS = 30;
const PAGE_SIZE = 100;
const DAY_MS = 24 * 60 * 60 * 1000;

const deleteMode = process.argv.includes("--yes") || process.argv.includes("-y");

const client = createClient(loadConfig());
const cutoff = new Date(Date.now() - MAX_AGE_DAYS * DAY_MS).toISOString();

const hasAnswer = (entry: Entry) =>
    Object.values(entry.fields.answer ?? {}).some(
        (value) => typeof value === "string" && value.trim() !== "",
    );

const findExpired = async (): Promise<Entry[]> => {
    const expired: Entry[] = [];

    for (let skip = 0; ; skip += PAGE_SIZE) {
        const { items, total } = await client.getEntries({
            content_type: "question",
            "sys.createdAt[lt]": cutoff,
            order: "sys.createdAt",
            limit: String(PAGE_SIZE),
            skip: String(skip),
        });
        expired.push(...items.filter((entry) => !hasAnswer(entry)));

        if (skip + PAGE_SIZE >= total) {
            return expired;
        }
    }
};

const describe = (entry: Entry) => {
    const created = entry.sys.createdAt?.slice(0, 10) ?? "unknown";
    const question = Object.values(entry.fields.question ?? {})[0];
    return `${entry.sys.id}  ${created}  ${String(question ?? "").slice(0, 60)}`;
};

const expired = await findExpired();

if (expired.length === 0) {
    console.log(`No unanswered questions older than ${MAX_AGE_DAYS} days.`);
    process.exit(0);
}

console.log(`${expired.length} unanswered question(s) older than ${MAX_AGE_DAYS} days:`);
expired.forEach((entry) => console.log(`  ${describe(entry)}`));

if (!deleteMode) {
    console.log("\nDry run. Run again with --yes to delete them.");
    process.exit(0);
}

for (const entry of expired) {
    await client.deleteEntry(entry.sys.id);
}
console.log(`\nDeleted ${expired.length} question(s).`);
