export interface ContentfulConfig {
    spaceId: string;
    environment: string;
    token: string;
}

export const loadConfig = (): ContentfulConfig => {
    const spaceId = process.env.CONTENTFUL_SPACE_ID;
    const token = process.env.CONTENTFUL_MANAGEMENT_TOKEN;
    const environment = process.env.CONTENTFUL_ENVIRONMENT || "master";

    if (!spaceId || !token) {
        const missing = [
            !spaceId && "CONTENTFUL_SPACE_ID",
            !token && "CONTENTFUL_MANAGEMENT_TOKEN",
        ].filter(Boolean);
        throw new Error(
            `Missing env vars: ${missing.join(", ")}. ` +
                "Copy packages/migrations/.env.example to .env.local and fill it in.",
        );
    }

    return { spaceId, environment, token };
};
