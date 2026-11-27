import { DISCLAIMER } from "./disclaimer";
import { PRIVACY_NOTE } from "./privacy";
import { SOURCE_URL } from "./source";

const HEADERS = { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" };

export const markdownResponse = (text: string): Response =>
    new Response(
        `${text}\n\n---\n\n_${DISCLAIMER} [Read the source](${SOURCE_URL})._\n\n_${PRIVACY_NOTE}_\n`,
        { headers: HEADERS },
    );

export const markdownNotFound = (): Response =>
    new Response("# Not found\n", { status: 404, headers: HEADERS });
