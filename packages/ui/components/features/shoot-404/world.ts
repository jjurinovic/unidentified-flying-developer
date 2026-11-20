export const CELL = 6;
export const STEP = CELL + 1;
export const PLAYER_SIZE = 18;
export const LIVES = 3;

const PLAYER_OFFSET = 20;

const GLYPHS: Record<string, string[]> = {
    "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
    "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
};

const FORMATION_WIDTH = (3 * 5 + 2 * 2) * STEP;

export type Phase = "idle" | "playing" | "won" | "lost";

export interface Layout {
    width: number;
    height: number;
}

export const LANDSCAPE: Layout = { width: 320, height: 200 };
export const PORTRAIT: Layout = { width: 200, height: 250 };

export interface Block {
    x: number;
    y: number;
    alive: boolean;
}

export interface Bullet {
    x: number;
    y: number;
}

export interface World {
    width: number;
    height: number;
    playerY: number;
    blocks: Block[];
    offsetX: number;
    offsetY: number;
    direction: 1 | -1;
    playerX: number;
    bullet: Bullet | null;
    enemyBullets: Bullet[];
    cooldown: number;
    enemyTimer: number;
    lives: number;
    score: number;
}

const createBlocks = (): Block[] =>
    ["4", "0", "4"].flatMap((glyph, index) =>
        GLYPHS[glyph]!.flatMap((row, y) =>
            [...row].flatMap((cell, x) =>
                cell === "1" ? [{ x: (index * 7 + x) * STEP, y: y * STEP, alive: true }] : [],
            ),
        ),
    );

export const createWorld = ({ width, height }: Layout): World => ({
    width,
    height,
    playerY: height - PLAYER_OFFSET,
    blocks: createBlocks(),
    offsetX: (width - FORMATION_WIDTH) / 2,
    offsetY: 18,
    direction: 1,
    playerX: width / 2,
    bullet: null,
    enemyBullets: [],
    cooldown: 0,
    enemyTimer: 1.2,
    lives: LIVES,
    score: 0,
});

export const layoutFor = (width: number, height: number): Layout =>
    height > width ? PORTRAIT : LANDSCAPE;
