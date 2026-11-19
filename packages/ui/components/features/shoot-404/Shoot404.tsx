"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
    LOGO_ANTENNA_TIP_RADIUS,
    LOGO_ANTENNA_TIPS,
    LOGO_ANTENNAE_PATH,
    LOGO_GOGGLES_PATH,
    LOGO_HEAD_PATH,
} from "../../primitives/brand/logo-mark/LogoMark";
import styles from "./Shoot404.module.scss";

const WIDTH = 320;
const HEIGHT = 200;
const CELL = 6;
const STEP = CELL + 1;
const PLAYER_Y = HEIGHT - 20;
const PLAYER_SIZE = 18;
const PLAYER_SPEED = 140;
const BULLET_SPEED = 220;
const ENEMY_BULLET_SPEED = 90;
const FIRE_COOLDOWN = 0.3;
const LIVES = 3;
const POINTS = 10;

const GLYPHS: Record<string, string[]> = {
    "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
    "0": ["01110", "10001", "10011", "10101", "11001", "10001", "01110"],
};

type Phase = "idle" | "playing" | "won" | "lost";

interface Block {
    x: number;
    y: number;
    alive: boolean;
}

interface Bullet {
    x: number;
    y: number;
}

interface World {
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

const FORMATION_WIDTH = (3 * 5 + 2 * 2) * STEP;

const createWorld = (): World => ({
    blocks: createBlocks(),
    offsetX: (WIDTH - FORMATION_WIDTH) / 2,
    offsetY: 18,
    direction: 1,
    playerX: WIDTH / 2,
    bullet: null,
    enemyBullets: [],
    cooldown: 0,
    enemyTimer: 1.2,
    lives: LIVES,
    score: 0,
});

const subscribeToMotion = (onChange: () => void) => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
};

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const Shoot404 = () => {
    const sceneRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const worldRef = useRef<World>(createWorld());
    const inputRef = useRef({
        left: false,
        right: false,
        fire: false,
        pointerX: null as number | null,
    });
    const [phase, setPhase] = useState<Phase>("idle");
    const [score, setScore] = useState(0);
    const [lives, setLives] = useState(LIVES);
    const reducedMotion = useSyncExternalStore(
        subscribeToMotion,
        prefersReducedMotion,
        () => false,
    );

    useEffect(() => {
        const scene = sceneRef.current;
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");
        if (!scene || !canvas || !context) {
            return;
        }

        const css = getComputedStyle(scene);
        const colors = {
            block: css.getPropertyValue("--game-block"),
            player: css.getPropertyValue("--game-player"),
            lens: css.getPropertyValue("--game-lens"),
            outline: css.getPropertyValue("--game-outline"),
            enemy: css.getPropertyValue("--game-enemy"),
        };
        const head = new Path2D(LOGO_HEAD_PATH);
        const goggles = new Path2D(LOGO_GOGGLES_PATH);
        const antennae = new Path2D(LOGO_ANTENNAE_PATH);

        const resize = () => {
            const ratio = window.devicePixelRatio || 1;
            canvas.width = Math.round(canvas.clientWidth * ratio);
            canvas.height = Math.round(canvas.clientWidth * (HEIGHT / WIDTH) * ratio);
            const scale = canvas.width / WIDTH;
            context.setTransform(scale, 0, 0, scale, 0, 0);
            draw();
        };

        const draw = () => {
            const world = worldRef.current;
            context.clearRect(0, 0, WIDTH, HEIGHT);

            context.fillStyle = colors.block;
            for (const block of world.blocks) {
                if (block.alive) {
                    context.fillRect(world.offsetX + block.x, world.offsetY + block.y, CELL, CELL);
                }
            }

            context.save();
            context.translate(world.playerX - PLAYER_SIZE / 2, PLAYER_Y - PLAYER_SIZE / 2);
            context.scale(PLAYER_SIZE / 100, PLAYER_SIZE / 100);
            context.lineCap = "round";
            context.lineWidth = 12;
            context.strokeStyle = colors.outline;
            context.stroke(antennae);
            context.lineWidth = 5;
            context.strokeStyle = colors.player;
            context.stroke(antennae);
            context.lineWidth = 6;
            context.strokeStyle = colors.outline;
            context.fillStyle = colors.player;
            for (const tip of LOGO_ANTENNA_TIPS) {
                context.beginPath();
                context.arc(tip.x, tip.y, LOGO_ANTENNA_TIP_RADIUS + 1, 0, Math.PI * 2);
                context.fill();
                context.stroke();
            }
            context.fill(head);
            context.stroke(head);
            context.fillStyle = colors.lens;
            context.fill(goggles);
            context.stroke(goggles);
            context.restore();

            context.fillStyle = colors.player;
            if (world.bullet) {
                context.fillRect(world.bullet.x - 0.75, world.bullet.y, 1.5, 5);
            }
            context.fillStyle = colors.enemy;
            for (const bullet of world.enemyBullets) {
                context.fillRect(bullet.x - 1, bullet.y, 2, 4);
            }
        };

        const observer = new ResizeObserver(resize);
        observer.observe(canvas);
        resize();

        if (phase !== "playing") {
            return () => observer.disconnect();
        }

        const update = (dt: number) => {
            const world = worldRef.current;
            const input = inputRef.current;

            if (input.pointerX !== null) {
                const distance = input.pointerX - world.playerX;
                world.playerX +=
                    Math.sign(distance) * Math.min(Math.abs(distance), PLAYER_SPEED * dt);
            } else {
                world.playerX += (Number(input.right) - Number(input.left)) * PLAYER_SPEED * dt;
            }
            world.playerX = Math.min(
                Math.max(world.playerX, PLAYER_SIZE / 2),
                WIDTH - PLAYER_SIZE / 2,
            );

            world.cooldown -= dt;
            if ((input.fire || input.pointerX !== null) && !world.bullet && world.cooldown <= 0) {
                world.bullet = { x: world.playerX, y: PLAYER_Y - PLAYER_SIZE / 2 };
                world.cooldown = FIRE_COOLDOWN;
            }

            if (world.bullet) {
                world.bullet.y -= BULLET_SPEED * dt;
                const { x, y } = world.bullet;
                const hit = world.blocks.find(
                    (block) =>
                        block.alive &&
                        x >= world.offsetX + block.x &&
                        x <= world.offsetX + block.x + CELL &&
                        y >= world.offsetY + block.y &&
                        y <= world.offsetY + block.y + CELL,
                );
                if (hit) {
                    hit.alive = false;
                    world.bullet = null;
                    world.score += POINTS;
                    setScore(world.score);
                } else if (y < 0) {
                    world.bullet = null;
                }
            }

            const alive = world.blocks.filter((block) => block.alive);
            if (alive.length === 0) {
                setPhase("won");
                return;
            }

            const progress = 1 - alive.length / world.blocks.length;
            world.offsetX += world.direction * (10 + 50 * progress) * dt;
            const left = world.offsetX + Math.min(...alive.map((block) => block.x));
            const right = world.offsetX + Math.max(...alive.map((block) => block.x)) + CELL;
            if (
                (world.direction === 1 && right >= WIDTH - 4) ||
                (world.direction === -1 && left <= 4)
            ) {
                world.direction = world.direction === 1 ? -1 : 1;
                world.offsetY += STEP;
            }

            const bottom = world.offsetY + Math.max(...alive.map((block) => block.y)) + CELL;
            if (bottom >= PLAYER_Y - PLAYER_SIZE / 2) {
                setPhase("lost");
                return;
            }

            world.enemyTimer -= dt;
            if (world.enemyTimer <= 0) {
                const shooter = alive[Math.floor(Math.random() * alive.length)]!;
                world.enemyBullets.push({
                    x: world.offsetX + shooter.x + CELL / 2,
                    y: world.offsetY + shooter.y + CELL,
                });
                world.enemyTimer = 0.5 + Math.random() * (1.4 - progress);
            }

            for (const bullet of world.enemyBullets) {
                bullet.y += ENEMY_BULLET_SPEED * dt;
            }
            const playerHit = world.enemyBullets.some(
                (bullet) =>
                    Math.abs(bullet.x - world.playerX) < PLAYER_SIZE / 2 &&
                    Math.abs(bullet.y - PLAYER_Y) < PLAYER_SIZE / 2,
            );
            world.enemyBullets = world.enemyBullets.filter((bullet) => bullet.y < HEIGHT);
            if (playerHit) {
                world.enemyBullets = [];
                world.lives -= 1;
                setLives(world.lives);
                if (world.lives === 0) {
                    setPhase("lost");
                }
            }
        };

        const keys: Record<string, "left" | "right" | "fire"> = {
            ArrowLeft: "left",
            KeyA: "left",
            ArrowRight: "right",
            KeyD: "right",
            Space: "fire",
        };
        const onKey = (event: KeyboardEvent) => {
            const action = keys[event.code];
            if (!action) {
                return;
            }
            event.preventDefault();
            inputRef.current.pointerX = null;
            inputRef.current[action] = event.type === "keydown";
        };
        const toWorldX = (event: PointerEvent) => {
            const rect = canvas.getBoundingClientRect();
            return ((event.clientX - rect.left) / rect.width) * WIDTH;
        };
        const onPointerDown = (event: PointerEvent) => {
            canvas.setPointerCapture(event.pointerId);
            inputRef.current.pointerX = toWorldX(event);
        };
        const onPointerMove = (event: PointerEvent) => {
            if (inputRef.current.pointerX !== null) {
                inputRef.current.pointerX = toWorldX(event);
            }
        };
        const onPointerUp = () => {
            inputRef.current.pointerX = null;
        };

        window.addEventListener("keydown", onKey);
        window.addEventListener("keyup", onKey);
        canvas.addEventListener("pointerdown", onPointerDown);
        canvas.addEventListener("pointermove", onPointerMove);
        canvas.addEventListener("pointerup", onPointerUp);
        canvas.addEventListener("pointercancel", onPointerUp);

        let frame = 0;
        let last = performance.now();
        const loop = (now: number) => {
            update(Math.min((now - last) / 1000, 0.05));
            last = now;
            draw();
            frame = requestAnimationFrame(loop);
        };
        frame = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("keyup", onKey);
            canvas.removeEventListener("pointerdown", onPointerDown);
            canvas.removeEventListener("pointermove", onPointerMove);
            canvas.removeEventListener("pointerup", onPointerUp);
            canvas.removeEventListener("pointercancel", onPointerUp);
            inputRef.current = { left: false, right: false, fire: false, pointerX: null };
        };
    }, [phase]);

    const start = () => {
        worldRef.current = createWorld();
        setScore(0);
        setLives(LIVES);
        setPhase("playing");
    };

    return (
        <div ref={sceneRef} className={styles.scene} data-phase={phase}>
            <div className={styles.hud} aria-hidden="true">
                <span>SCORE {String(score).padStart(4, "0")}</span>
                <span>LIVES {"●".repeat(lives)}</span>
            </div>
            <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />

            {phase !== "playing" && !reducedMotion && (
                <div className={styles.overlay}>
                    {phase === "won" && (
                        <p className={styles.message}>Page not found. But you found this.</p>
                    )}
                    {phase === "lost" && <p className={styles.message}>The 404 won this time.</p>}
                    <button type="button" className={styles.play} onClick={start}>
                        {phase === "idle" ? "Shoot the 404" : "Play again"}
                    </button>
                    {phase === "idle" && (
                        <p className={styles.hint}>← → to move, space to shoot. Drag on touch.</p>
                    )}
                </div>
            )}
        </div>
    );
};
