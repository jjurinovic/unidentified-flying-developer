import {
    LOGO_ANTENNA_TIP_RADIUS,
    LOGO_ANTENNA_TIPS,
    LOGO_ANTENNAE_PATH,
    LOGO_GOGGLES_PATH,
    LOGO_HEAD_PATH,
} from "../../primitives/brand/logo-mark/LogoMark";
import { CELL, PLAYER_SIZE, type World } from "./world";

export const createRenderer = (canvas: HTMLCanvasElement, theme: HTMLElement) => {
    const context = canvas.getContext("2d");

    if (!context) {
        return null;
    }

    const css = getComputedStyle(theme);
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

    let scale = 1;

    const resize = (world: World) => {
        const ratio = window.devicePixelRatio || 1;
        const { clientWidth, clientHeight } = canvas;
        canvas.width = Math.round(clientWidth * ratio);
        canvas.height = Math.round(clientHeight * ratio);
        scale = Math.min(clientWidth / world.width, clientHeight / world.height);
        const x = (clientWidth - world.width * scale) / 2;
        const y = (clientHeight - world.height * scale) / 2;
        context.setTransform(scale * ratio, 0, 0, scale * ratio, x * ratio, y * ratio);
    };

    const drawBlocks = (world: World) => {
        context.fillStyle = colors.block;
        for (const block of world.blocks) {
            if (block.alive) {
                context.fillRect(world.offsetX + block.x, world.offsetY + block.y, CELL, CELL);
            }
        }
    };

    const drawPlayer = (world: World) => {
        context.save();
        context.translate(world.playerX - PLAYER_SIZE / 2, world.playerY - PLAYER_SIZE / 2);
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
    };

    const drawBullets = (world: World) => {
        context.fillStyle = colors.player;

        if (world.bullet) {
            context.fillRect(world.bullet.x - 0.75, world.bullet.y, 1.5, 5);
        }
        context.fillStyle = colors.enemy;
        for (const bullet of world.enemyBullets) {
            context.fillRect(bullet.x - 1, bullet.y, 2, 4);
        }
    };

    const draw = (world: World) => {
        context.clearRect(0, 0, world.width, world.height);
        drawBlocks(world);
        drawPlayer(world);
        drawBullets(world);
    };

    return { resize, draw, getScale: () => scale };
};
