import { Button } from "../../primitives/button/Button";
import styles from "./PreviewBanner.module.scss";

export interface PreviewBannerProps {
    exitAction: () => Promise<void>;
}

export const PreviewBanner = ({ exitAction }: PreviewBannerProps) => (
    <aside className={styles.banner} role="status">
        <span>Preview mode: you are seeing unpublished content.</span>
        <form action={exitAction}>
            <Button type="submit" variant="ghost">
                Exit preview
            </Button>
        </form>
    </aside>
);
