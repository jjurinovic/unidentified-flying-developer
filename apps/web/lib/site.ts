const LOCAL_URL = "http://localhost:3000";

export const siteUrl = (): string => {
    if (process.env.SITE_URL) {
        return process.env.SITE_URL;
    }
    const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
    return vercelHost ? `https://${vercelHost}` : LOCAL_URL;
};

export const absoluteUrl = (path: string): string => new URL(path, siteUrl()).toString();
