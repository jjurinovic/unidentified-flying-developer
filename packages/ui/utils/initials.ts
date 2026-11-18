export const initials = (name: string): string =>
    name
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase())
        .join("");
