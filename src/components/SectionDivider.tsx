import type { CSSProperties } from "react";
import styles from "./SectionDivider.module.css";

export type DividerScene = "hills" | "redwoods" | "coast" | "city";

interface SectionDividerProps {
    scene: DividerScene;
    // Colour of the section above (shows as the sky). "transparent" lets the page gradient show through.
    from: string;
    // Colour of the section below (fills the front hill so the landscape blends into it).
    to: string;
}

export default function SectionDivider({ scene, from, to }: SectionDividerProps) {
    const style = { backgroundColor: from, "--next": to } as CSSProperties;
    return <div aria-hidden="true" className={`${styles.divider} ${styles[scene]}`} style={style} />;
}
