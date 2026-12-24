/*
 * Shared train data for the bottom-of-screen train (BartTrain) and the About scene (AboutScene).
 * Both show the *same* trip: it crosses the bottom of the screen, then pulls into the scene's station.
 * The "-left" / "-right" SVG files have their lights set for that travel direction.
 */

export type Direction = "left" | "right";
export type Slice = [start: number, width: number]; // in source SVG units

export interface TrainType {
    name: string;
    src: (dir: Direction) => string;
    viewBox: [minX: number, width: number]; // the source SVG's own viewBox
    // Slices used by BartTrain to stretch the 4-car SVG into a 6-car train
    cabLeft: Slice; // includes its gangway
    middle: Slice; // includes its gangway
    cabRight: Slice;
}

const FOTF_LINES = ["blue", "green", "orange", "red", "yellow"];

export const TRAIN_TYPES: TrainType[] = [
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

export interface Trip {
    id: number;
    typeIndex: number;
    direction: Direction;
    href: string; // the exact SVG (incl. line colour) used for this trip, in both places
}

// The first trip is fixed so the server and client render the same thing
export const FIRST_TRIP: Trip = {
    id: 0,
    typeIndex: 0,
    direction: "right",
    href: "/bart-models/current-style/train-blue-right.svg",
};

export function nextTrip(prev: Trip): Trip {
    const typeIndex = (prev.typeIndex + 1) % TRAIN_TYPES.length;
    const direction: Direction = prev.direction === "right" ? "left" : "right";
    return { id: prev.id + 1, typeIndex, direction, href: TRAIN_TYPES[typeIndex].src(direction) };
}
