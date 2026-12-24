"use client";

import styles from "./BartTrain.module.css";
import { TRAIN_TYPES, type Slice } from "@/lib/trains";
import { useTrains } from "./TrainDispatcher";

/*
 * The train that crosses the bottom of the screen. Which train, and when, is decided by
 * TrainDispatcher: after it leaves the screen, the same train can pull into the About scene.
 * Trains with `cars` data (the BART 4-car SVGs) are sliced into a leading cab, a middle car
 * (repeated) and a trailing cab to make 6 cars; other trains are shown at their natural length.
 */

const MIDDLE_CARS = 4; // 2 cabs + 4 middle cars = 6 cars
const DISPLAY_HEIGHT = 28; // px on screen

export default function BartTrain() {
    const trains = useTrains();
    if (!trains) return null;

    const { trip, phase, bottomDone } = trains;
    const type = TRAIN_TYPES[trip.typeIndex];
    const [minX, minY, srcWidth, srcHeight] = type.viewBox;

    let viewBox: string;
    let totalWidth: number;
    let pieces;
    if (type.cars) {
        const { cabLeft, middle, cabRight } = type.cars;
        const slices: Slice[] = [cabLeft, ...Array(MIDDLE_CARS).fill(middle), cabRight];
        totalWidth = slices.reduce((sum, [, w]) => sum + w, 0);
        viewBox = `0 ${minY} ${totalWidth} ${srcHeight}`;
        let offset = 0;
        pieces = slices.map(([start, width], i) => {
            const piece = (
                <svg key={i} x={offset} y={minY} width={width} height={srcHeight} viewBox={`${start} ${minY} ${width} ${srcHeight}`}>
                    <image href={trip.href} x={minX} y={minY} width={srcWidth} height={srcHeight} />
                </svg>
            );
            offset += width;
            return piece;
        });
    } else {
        totalWidth = srcWidth;
        viewBox = `${minX} ${minY} ${srcWidth} ${srcHeight}`;
        pieces = <image href={trip.href} x={minX} y={minY} width={srcWidth} height={srcHeight} />;
    }
    const displayWidth = Math.round((totalWidth / srcHeight) * DISPLAY_HEIGHT);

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
                        viewBox={viewBox}
                    >
                        {pieces}
                    </svg>
                </div>
            )}
            <div className={styles.rail} />
        </div>
    );
}
