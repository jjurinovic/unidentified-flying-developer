"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isActivePath, type NavigationItem } from "../../../utils/navigation";
import styles from "./DesktopNavigation.module.scss";

interface DesktopNavigationProps {
    navigation: NavigationItem[];
}

export const DesktopNavigation = ({ navigation }: DesktopNavigationProps) => {
    const pathname = usePathname() ?? "";

    return (
        <nav aria-label="Main" className={styles.desktopNavigation}>
            <ul className={styles.links}>
                {navigation.map((item) => (
                    <li key={item.href}>
                        <Link
                            href={item.href}
                            className={styles.link}
                            aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                        >
                            {item.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
};
