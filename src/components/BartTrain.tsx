"use client";

import styles from "./BartTrain.module.css";
import { TRAIN_TYPES, type Slice } from "@/lib/trains";
import { useTrains } from "./TrainDispatcher";

/*
 * The train that crosses the bottom of the screen. Which train, and when, is decided by
 * TrainDispatcher: after it leaves the screen, the same train can pull into the About scene.
 * Each source SVG is a 4-car train; we slice it into a leading cab, a middle car (repeated)
 * and a trailing cab to make 6 cars.
 */

const SRC_HEIGHT = 120;
const MIDDLE_CARS = 4; // 2 cabs + 4 middle cars = 6 cars
const DISPLAY_HEIGHT = 28; // px on screen

export default function BartTrain() {
    const trains = useTrains();
    if (!trains) return null;

    const { trip, phase, bottomDone } = trains;
    const type = TRAIN_TYPES[trip.typeIndex];

    const slices: Slice[] = [type.cabLeft, ...Array(MIDDLE_CARS).fill(type.middle), type.cabRight];
    const totalWidth = slices.reduce((sum, [, w]) => sum + w, 0);
    const displayWidth = Math.round((totalWidth / SRC_HEIGHT) * DISPLAY_HEIGHT);

    let offset = 0;
    const pieces = slices.map(([start, width], i) => {
        const piece = (
            <svg key={i} x={offset} y={0} width={width} height={SRC_HEIGHT} viewBox={`${start} 0 ${width} ${SRC_HEIGHT}`}>
                <image href={trip.href} x={type.viewBox[0]} y={0} width={type.viewBox[1]} height={SRC_HEIGHT} />
            </svg>
        );
        offset += width;
        return piece;
    });

    return (
        <div className={styles.track} aria-hidden="true">
            {phase === "bottom" && (
                <div
                    // A new key per trip remounts the train, restarting the animation
                    key={trip.id}
                    className={`${styles.train} ${trip.direction === "right" ? styles.rideRight : styles.rideLeft}`}
                    style={{ width: displayWidth }}
                    onAnimationEnd={(e) => {
                        // Ignore the bubbling "rumble" animation from the inner svg
                        if (e.target === e.currentTarget) bottomDone();
                    }}
                >
                    <svg
                        className={styles.cars}
                        width={displayWidth}
                        height={DISPLAY_HEIGHT}
                        viewBox={`0 0 ${totalWidth} ${SRC_HEIGHT}`}
                    >
                        {pieces}
                    </svg>
                </div>
            )}
            <div className={styles.rail} />
        </div>
    );
}
