import type { NavigationItem } from "../../../utils/navigation";
import { Brand } from "../../primitives/brand/Brand";
import { DesktopNavigation } from "./desktop-navigation/DesktopNavigation";
import { MobileNavigation } from "./mobile-navigation/MobileNavigation";
import styles from "./Header.module.scss";

export interface HeaderProps {
    siteName: string;
    navigation: NavigationItem[];
}

export const Header = ({ siteName, navigation }: HeaderProps) => {
    const brand = <Brand siteName={siteName} />;

    return (
        <header className={styles.header} style={{ viewTransitionName: "site-header" }}>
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
