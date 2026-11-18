import Link from "next/link";
import { initials } from "../../utils/initials";
import type { NavigationItem } from "../../utils/navigation";
import { DesktopNavigation } from "./desktop-navigation/DesktopNavigation";
import { MobileNavigation } from "./mobile-navigation/MobileNavigation";
import styles from "./Header.module.scss";

export interface HeaderProps {
    siteName: string;
    navigation: NavigationItem[];
}

export const Header = ({ siteName, navigation }: HeaderProps) => {
    const brand = (
        <Link href="/" className={styles.brand}>
            <span className={styles.badge} aria-hidden="true">
                <span className={styles.ufo}>🛸</span>
            </span>
            <span className={styles.initials} aria-hidden="true">
                {initials(siteName)}
            </span>
            <span className={styles.visuallyHidden}>{siteName}</span>
        </Link>
    );

    return (
        <header className={styles.header}>
            <div className={styles.bar}>
                {brand}
                {navigation.length > 0 && (
                    <>
                        <DesktopNavigation navigation={navigation} />
                        <div className={styles.actions}>
                            <MobileNavigation brand={brand} navigation={navigation} />
                        </div>
                    </>
                )}
            </div>
        </header>
    );
};
