export interface NavigationItem {
    label: string;
    href: string;
}

export const isActivePath = (pathname: string, href: string): boolean =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
