/* eslint-disable @next/next/no-img-element -- tiny decorative SVGs */
import styles from "./CatPeek.module.css";

/*
 * A cat head, paw or tail that pops out of an element's edge on hover.
 *
 * Usage: give the element the `catHost` class and render <CatPeek /> inside it.
 *   <Box className={catHost}> <CatPeek pose="paw" side="right" /> ...content </Box>
 *
 * Don't put it inside an element with overflow: hidden (it would be clipped); wrap that element instead.
 */

export const catHost = styles.host;

export type CatPose = "head" | "paw" | "tail";

const SRC: Record<CatPose, string> = {
    head: "/cat-poses/cat-head.svg",
    paw: "/cat-poses/cat-paw.svg",
    tail: "/cat-poses/cat-tail.svg",
};

interface CatPeekProps {
    pose: CatPose;
    side?: "left" | "center" | "right";
    // "up" pops out above the top edge; "down" hangs below the bottom edge (for the navbar)
    direction?: "up" | "down";
}

export default function CatPeek({ pose, side = "right", direction = "up" }: CatPeekProps) {
    const anchor = [styles.anchor, styles[side], direction === "down" ? styles.down : ""].join(" ");

    return (
        <span className={anchor} aria-hidden="true">
            <span className={styles.window}>
                <img className={`${styles.cat} ${styles[pose]}`} src={SRC[pose]} alt="" />
            </span>
            {pose === "head" && direction === "up" && (
                <img className={styles.paws} src="/cat-poses/cat-paws.svg" alt="" />
            )}
        </span>
    );
}
