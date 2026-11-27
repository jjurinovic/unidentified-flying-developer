import { DISCLAIMER } from "./disclaimer";
import { NOT_FOUND } from "./not-found";
import { PRIVACY_NOTE } from "./privacy";
import { absoluteUrl } from "./site";
import { SOURCE_URL } from "./source";

const HEADERS = { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" };

const withNotes = (text: string): string =>
    `${text}\n\n---\n\n_${DISCLAIMER} [Read the source](${SOURCE_URL})._\n\n_${PRIVACY_NOTE}_\n`;

export const markdownResponse = (text: string): Response =>
    new Response(withNotes(text), { headers: HEADERS });

export const markdownNotFound = (): Response =>
    new Response(
        withNotes(
            `_${NOT_FOUND.code}_\n\n# ${NOT_FOUND.title}\n\n${NOT_FOUND.text}\n\n[${NOT_FOUND.homeLabel}](${absoluteUrl("/index.md")})`,
        ),
        { status: 404, headers: HEADERS },
    );
