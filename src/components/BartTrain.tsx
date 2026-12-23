"use client";

import { useState } from "react";
import styles from "./BartTrain.module.css";

/*
 * Cycles through three BART train types from /public/bart-models, alternating
 * direction each trip. Each source SVG is a 4-car train; we slice it into a
 * leading cab, a middle car (repeated) and a trailing cab to make 6 cars.
 * The "-left" / "-right" files have their lights set for that travel direction.
 */

type Direction = "left" | "right";
type Slice = [start: number, width: number]; // in source SVG units

interface TrainType {
    name: string;
    src: (dir: Direction) => string;
    viewBox: [minX: number, width: number]; // the source SVG's own viewBox
    cabLeft: Slice; // includes its gangway
    middle: Slice; // includes its gangway
    cabRight: Slice;
}

const FOTF_LINES = ["blue", "green", "orange", "red", "yellow"];

const TRAIN_TYPES: TrainType[] = [
    {
        name: "Fleet of the Future",
        // Pick a random line colour each time this type comes around
        src: (dir) => {
            const line = FOTF_LINES[Math.floor(Math.random() * FOTF_LINES.length)];
            return `/bart-models/current-style/train-${line}-${dir}.svg`;
        },
        viewBox: [0, 2830],
        cabLeft: [0, 712],
        middle: [712, 710],
        cabRight: [2132, 698],
    },
    {
        name: "Legacy A",
        src: (dir) => `/bart-models/legacy-a-style/train-legacy-a-${dir}.svg`,
        viewBox: [0, 2930],
        cabLeft: [0, 762],
        middle: [762, 710],
        cabRight: [2182, 748],
    },
    {
        name: "Legacy C",
        src: (dir) => `/bart-models/legacy-c-style/train-legacy-c-${dir}.svg`,
        viewBox: [-6, 2842],
        cabLeft: [-6, 718],
        middle: [712, 710],
        cabRight: [2132, 704],
    },
];

const SRC_HEIGHT = 120;
const MIDDLE_CARS = 4; // 2 cabs + 4 middle cars = 6 cars
const DISPLAY_HEIGHT = 28; // px on screen

interface Trip {
    id: number;
    typeIndex: number;
    direction: Direction;
    href: string;
}

// The first trip is fixed so the server and client render the same thing
const FIRST_TRIP: Trip = {
    id: 0,
    typeIndex: 0,
    direction: "right",
    href: "/bart-models/current-style/train-blue-right.svg",
};

function nextTrip(prev: Trip): Trip {
    const typeIndex = (prev.typeIndex + 1) % TRAIN_TYPES.length;
    const direction: Direction = prev.direction === "right" ? "left" : "right";
    return { id: prev.id + 1, typeIndex, direction, href: TRAIN_TYPES[typeIndex].src(direction) };
}

export default function BartTrain() {
    const [trip, setTrip] = useState<Trip>(FIRST_TRIP);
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
            <div
                // A new key per trip remounts the train, restarting the animation
                key={trip.id}
                className={`${styles.train} ${trip.direction === "right" ? styles.rideRight : styles.rideLeft}`}
                style={{ width: displayWidth }}
                onAnimationEnd={(e) => {
                    // Ignore the bubbling "rumble" animation from the inner svg
                    if (e.target === e.currentTarget) setTrip(nextTrip);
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
            <div className={styles.rail} />
        </div>
    );
}
