import type { ComponentMigration } from "../src/types.ts";
import { getPersonMigration } from "./person.ts";

export const migrations: ComponentMigration[] = [getPersonMigration()];
