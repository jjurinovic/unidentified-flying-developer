const HEADERS = { "Content-Type": "text/markdown; charset=utf-8", Vary: "Accept" };

export const markdownResponse = (text: string): Response =>
    new Response(`${text}\n`, { headers: HEADERS });

export const markdownNotFound = (): Response =>
    new Response("# Not found\n", { status: 404, headers: HEADERS });
