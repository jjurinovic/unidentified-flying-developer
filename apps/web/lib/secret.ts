import { createHash, timingSafeEqual } from "node:crypto";

const digest = (value: string) => createHash("sha256").update(value).digest();

export const secretsMatch = (received: string | null, expected: string): boolean =>
    received !== null && timingSafeEqual(digest(received), digest(expected));
