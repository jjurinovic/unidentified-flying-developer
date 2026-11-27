export const HOME_SLUG = "/";

export const CONTACT_PATH = "/contact";

export const MISSIONS_PATH = "/missions";

export const BLOG_PATH = "/blog";

export const pagePath = (slug: string): string => (slug === HOME_SLUG ? "/" : `/${slug}`);

export const articlePath = (slug: string): string => `${BLOG_PATH}/${slug}`;

export const missionPath = (slug: string): string => `${MISSIONS_PATH}/${slug}`;

export const pageSegments = (slug: string): string[] => (slug === HOME_SLUG ? [] : [slug]);

export const pageSlugFromSegments = (segments: string[] | undefined): string | null => {
    if (!segments || segments.length === 0) {
        return HOME_SLUG;
    }

    if (segments.length === 1 && segments[0]) {
        return segments[0];
    }
    return null;
};

export const markdownPath = (path: string): string => (path === "/" ? "/index.md" : `${path}.md`);
