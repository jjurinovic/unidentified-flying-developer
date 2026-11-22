const required = (name: string): string => {
    const value = process.env[name];

    if (!value) {
        throw new Error(`Missing environment variable ${name}. See apps/web/.env.example.`);
    }
    return value;
};

export const contentfulConfig = {
    get spaceId() {
        return required("CONTENTFUL_SPACE_ID");
    },
    get environment() {
        return process.env.CONTENTFUL_ENVIRONMENT || "master";
    },
    get accessToken() {
        return required("CONTENTFUL_ACCESS_TOKEN");
    },
    get previewAccessToken() {
        return required("CONTENTFUL_PREVIEW_ACCESS_TOKEN");
    },
    get previewSecret() {
        return required("CONTENTFUL_PREVIEW_SECRET");
    },
    get revalidateSecret() {
        return required("CONTENTFUL_REVALIDATE_SECRET");
    },
    get managementToken() {
        return required("CONTENTFUL_MANAGEMENT_TOKEN");
    },
};
