import type { Input } from "./input";
import { CELL, PLAYER_SIZE, STEP, type Phase, type World } from "./world";

const PLAYER_SPEED = 140;
const BULLET_SPEED = 220;
const ENEMY_BULLET_SPEED = 90;
const FIRE_COOLDOWN = 0.3;
const POINTS = 10;

const movePlayer = (world: World, input: Input, dt: number) => {
    world.playerX += input.dragX + (Number(input.right) - Number(input.left)) * PLAYER_SPEED * dt;
    input.dragX = 0;
    world.playerX = Math.min(
        Math.max(world.playerX, PLAYER_SIZE / 2),
        world.width - PLAYER_SIZE / 2,
    );
};

const firePlayerBullet = (world: World, input: Input, dt: number) => {
    world.cooldown -= dt;

    if ((input.fire || input.touching) && !world.bullet && world.cooldown <= 0) {
        world.bullet = { x: world.playerX, y: world.playerY - PLAYER_SIZE / 2 };
        world.cooldown = FIRE_COOLDOWN;
    }
};

const movePlayerBullet = (world: World, dt: number) => {
    if (!world.bullet) {
        return;
    }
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
    } else if (y < 0) {
        world.bullet = null;
    }
};

interface Formation {
    count: number;
    left: number;
    right: number;
    bottom: number;
}

const measureFormation = (world: World): Formation => {
    const formation = { count: 0, left: Infinity, right: -Infinity, bottom: -Infinity };
    for (const block of world.blocks) {
        if (block.alive) {
            formation.count += 1;
            formation.left = Math.min(formation.left, block.x);
            formation.right = Math.max(formation.right, block.x + CELL);
            formation.bottom = Math.max(formation.bottom, block.y + CELL);
        }
    }
    return formation;
};

const moveFormation = (world: World, formation: Formation, progress: number, dt: number) => {
    world.offsetX += world.direction * (10 + 50 * progress) * dt;
    const left = world.offsetX + formation.left;
    const right = world.offsetX + formation.right;

    if (
        (world.direction === 1 && right >= world.width - 4) ||
        (world.direction === -1 && left <= 4)
    ) {
        world.direction = world.direction === 1 ? -1 : 1;
        world.offsetY += STEP;
    }
};

const fireEnemyBullet = (world: World, progress: number, dt: number) => {
    world.enemyTimer -= dt;

    if (world.enemyTimer > 0) {
        return;
    }
    const alive = world.blocks.filter((block) => block.alive);
    const shooter = alive[Math.floor(Math.random() * alive.length)]!;
    world.enemyBullets.push({
        x: world.offsetX + shooter.x + CELL / 2,
        y: world.offsetY + shooter.y + CELL,
    });
    world.enemyTimer = 0.5 + Math.random() * (1.4 - progress);
};

const moveEnemyBullets = (world: World, dt: number) => {
    for (const bullet of world.enemyBullets) {
        bullet.y += ENEMY_BULLET_SPEED * dt;
    }
    const playerHit = world.enemyBullets.some(
        (bullet) =>
            Math.abs(bullet.x - world.playerX) < PLAYER_SIZE / 2 &&
            Math.abs(bullet.y - world.playerY) < PLAYER_SIZE / 2,
    );
    world.enemyBullets = world.enemyBullets.filter((bullet) => bullet.y < world.height);

    if (playerHit) {
        world.enemyBullets = [];
        world.lives -= 1;
    }
};

export const update = (world: World, input: Input, dt: number): Phase => {
    movePlayer(world, input, dt);
    firePlayerBullet(world, input, dt);
    movePlayerBullet(world, dt);

    const formation = measureFormation(world);

    if (formation.count === 0) {
        return "won";
    }

    const progress = 1 - formation.count / world.blocks.length;
    moveFormation(world, formation, progress, dt);

    if (world.offsetY + formation.bottom >= world.playerY - PLAYER_SIZE / 2) {
        return "lost";
    }

    fireEnemyBullet(world, progress, dt);
    moveEnemyBullets(world, dt);

    return world.lives === 0 ? "lost" : "playing";
};
