import styles from "./LogoMark.module.scss";

export const LOGO_ANTENNAE_PATH = "M39 28 C36 21 31 16 26 13 M61 28 C64 21 69 16 74 13";
export const LOGO_ANTENNA_TIPS = [
    { x: 22.5, y: 11 },
    { x: 77.5, y: 11 },
];
export const LOGO_ANTENNA_TIP_RADIUS = 5.5;
export const LOGO_HEAD_PATH =
    "M50 22 C70 22 80 36 80 52 C80 68 63 88 50 93 C37 88 20 68 20 52 C20 36 30 22 50 22 Z";
const SHADE =
    "M70 32 C77 42 77 60 66 76 C60 84 55 88 51 90 C62 82 72 66 72 52 C72 44 71 37 70 32 Z";
export const LOGO_GOGGLES_PATH =
    "M19 43 H81 Q86 43 86 48 V57 Q86 61 82 62 L63 66 Q58 67 56 63 L53 57 Q50 52 47 57 L44 63 Q42 67 37 66 L18 62 Q14 61 14 57 V48 Q14 43 19 43 Z";

interface LogoMarkProps {
    className?: string;
}

export const LogoMark = ({ className }: LogoMarkProps) => (
    <svg
        viewBox="0 0 100 100"
        className={`${styles.logoMark} ${className ?? ""}`}
        aria-hidden="true"
        focusable="false"
    >
        <path d={LOGO_ANTENNAE_PATH} className={styles.antennaOutline} />
        <path d={LOGO_ANTENNAE_PATH} className={styles.antenna} />
        {LOGO_ANTENNA_TIPS.map((tip) => (
            <circle
                key={tip.x}
                cx={tip.x}
                cy={tip.y}
                r={LOGO_ANTENNA_TIP_RADIUS}
                className={styles.skin}
            />
        ))}
        <path d={LOGO_HEAD_PATH} className={styles.skin} />
        <path d={SHADE} className={styles.shade} />
        <path d="M33 37 Q37 29 46 27 M30 43 L32 40" className={styles.highlight} />
        <rect x="9" y="45" width="10" height="16" rx="5" className={styles.skin} />
        <rect x="81" y="45" width="10" height="16" rx="5" className={styles.skin} />
        <path d={LOGO_GOGGLES_PATH} className={styles.lens} />
        <path d="M30 59 L38 47 M36 59 L44 47 M64 59 L72 47" className={styles.glare} />
        <path d="M43 77 Q50 81 57 77" className={styles.line} />
    </svg>
);
