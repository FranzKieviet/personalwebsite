/*
 * Shared train data for the bottom-of-screen train (BartTrain) and the About scene (AboutScene).
 * Both show the *same* trip: it crosses the bottom of the screen, then pulls into the scene's station.
 * Artwork lives in public/trains/<train>/. The "-left" / "-right" SVG files have their lights set
 * for that travel direction.
 *
 * To add a train: drop its -left/-right SVGs in public/trains/<name>/ and add an entry below.
 * Without `cars`, it's shown at its natural length; with `cars`, BartTrain stretches it to 6 cars.
 */

export type Direction = "left" | "right";
export type Slice = [start: number, width: number]; // in source SVG units

export interface TrainType {
    name: string;
    src: (dir: Direction) => string;
    // The source SVG's own viewBox
    viewBox: [minX: number, minY: number, width: number, height: number];
    // Optional: where the cars split, so BartTrain can stretch a 4-car SVG into a 6-car train
    cars?: {
        cabLeft: Slice; // includes its gangway
        middle: Slice; // includes its gangway
        cabRight: Slice;
    };
}

const FOTF_LINES = ["blue", "green", "orange", "red", "yellow"];

export const TRAIN_TYPES: TrainType[] = [
    {
        name: "BART Fleet of the Future",
        // Pick a random line colour each time this type comes around
        src: (dir) => {
            const line = FOTF_LINES[Math.floor(Math.random() * FOTF_LINES.length)];
            return `/trains/bart-fotf/train-${line}-${dir}.svg`;
        },
        viewBox: [0, 0, 2830, 120],
        cars: { cabLeft: [0, 712], middle: [712, 710], cabRight: [2132, 698] },
    },
    {
        name: "Caltrain",
        src: (dir) => `/trains/caltrain/train-caltrain-${dir}.svg`,
        viewBox: [-10, -6, 2590, 126],
    },
    {
        name: "BART Legacy A",
        src: (dir) => `/trains/bart-legacy-a/train-legacy-a-${dir}.svg`,
        viewBox: [0, 0, 2930, 120],
        cars: { cabLeft: [0, 762], middle: [762, 710], cabRight: [2182, 748] },
    },
    {
        name: "Seoul Metro Line 2",
        src: (dir) => `/trains/seoul-line-2/train-seoul-line-2-${dir}.svg`,
        viewBox: [-10, 0, 2408, 120],
    },
    {
        name: "BART Legacy C",
        src: (dir) => `/trains/bart-legacy-c/train-legacy-c-${dir}.svg`,
        viewBox: [-6, 0, 2842, 120],
        cars: { cabLeft: [-6, 718], middle: [712, 710], cabRight: [2132, 704] },
    },
    {
        name: "KTX-Cheongryong",
        src: (dir) => `/trains/ktx-cheongnyong/train-ktx-cheongnyong-${dir}.svg`,
        viewBox: [-10, 0, 3045, 120],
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
    href: "/trains/bart-fotf/train-blue-right.svg",
};

export function nextTrip(prev: Trip): Trip {
    const id = prev.id + 1;
    const typeIndex = id % TRAIN_TYPES.length;
    // Alternate direction each trip, and shift the pattern every full cycle so each train
    // type takes turns going both ways (with an even number of types it would otherwise never change).
    const direction: Direction = (id + Math.floor(id / TRAIN_TYPES.length)) % 2 === 0 ? "right" : "left";
    return { id, typeIndex, direction, href: TRAIN_TYPES[typeIndex].src(direction) };
}
