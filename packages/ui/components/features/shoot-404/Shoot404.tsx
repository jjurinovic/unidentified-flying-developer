"use client";

import { useEffect, useRef, useState } from "react";
import { bindInput, createInput } from "./input";
import { createRenderer } from "./renderer";
import { update } from "./update";
import { useMediaQuery } from "../../../utils/useMediaQuery";
import { createWorld, LANDSCAPE, layoutFor, LIVES, type Phase } from "./world";
import styles from "./Shoot404.module.scss";

const MAX_FRAME_TIME = 0.05;

export const Shoot404 = () => {
    const sceneRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const worldRef = useRef(createWorld(LANDSCAPE));
    const inputRef = useRef(createInput());
    const [phase, setPhase] = useState<Phase>("idle");
    const [score, setScore] = useState(0);
    const [lives, setLives] = useState(LIVES);
    const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
    const touch = useMediaQuery("(pointer: coarse)");

    useEffect(() => {
        const scene = sceneRef.current;
        const canvas = canvasRef.current;
        const renderer = scene && canvas ? createRenderer(canvas, scene) : null;

        if (!canvas || !renderer) {
            return;
        }

        const fit = () => {
            if (phase === "idle") {
                const layout = layoutFor(canvas.clientWidth, canvas.clientHeight);

                if (worldRef.current.width !== layout.width) {
                    worldRef.current = createWorld(layout);
                }
            }
            renderer.resize(worldRef.current);
            renderer.draw(worldRef.current);
        };

        const observer = new ResizeObserver(fit);
        observer.observe(canvas);
        fit();

        if (phase !== "playing") {
            return () => observer.disconnect();
        }

        const unbindInput = bindInput(canvas, inputRef.current, renderer.getScale);

        let frame = 0;
        let last = performance.now();
        const loop = (now: number) => {
            const world = worldRef.current;
            const { score, lives } = world;
            const next = update(
                world,
                inputRef.current,
                Math.min((now - last) / 1000, MAX_FRAME_TIME),
            );
            last = now;

            if (world.score !== score) {
                setScore(world.score);
            }

            if (world.lives !== lives) {
                setLives(world.lives);
            }
            renderer.draw(world);

            if (next !== "playing") {
                setPhase(next);
                return;
            }
            frame = requestAnimationFrame(loop);
        };
        frame = requestAnimationFrame(loop);

        return () => {
            cancelAnimationFrame(frame);
            observer.disconnect();
            unbindInput();
        };
    }, [phase]);

    const start = () => {
        const canvas = canvasRef.current;
        worldRef.current = createWorld(
            canvas ? layoutFor(canvas.clientWidth, canvas.clientHeight) : LANDSCAPE,
        );
        setScore(0);
        setLives(LIVES);
        setPhase("playing");
        sceneRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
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
                        <p className={styles.hint}>
                            {touch
                                ? "Drag to move, hold to shoot."
                                : "← → to move, space to shoot."}
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};
