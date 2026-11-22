export interface Input {
    left: boolean;
    right: boolean;
    fire: boolean;
    touching: boolean;
    dragX: number;
}

export const createInput = (): Input => ({
    left: false,
    right: false,
    fire: false,
    touching: false,
    dragX: 0,
});

const KEYS: Record<string, "left" | "right" | "fire"> = {
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
    Space: "fire",
};

export const bindInput = (canvas: HTMLCanvasElement, input: Input, getScale: () => number) => {
    let lastX = 0;

    const onKey = (event: KeyboardEvent) => {
        const action = KEYS[event.code];

        if (!action) {
            return;
        }
        event.preventDefault();
        input[action] = event.type === "keydown";
    };
    const onPointerDown = (event: PointerEvent) => {
        canvas.setPointerCapture(event.pointerId);
        input.touching = true;
        lastX = event.clientX;
    };
    const onPointerMove = (event: PointerEvent) => {
        if (!input.touching) {
            return;
        }
        input.dragX += (event.clientX - lastX) / getScale();
        lastX = event.clientX;
    };
    const onPointerUp = () => {
        input.touching = false;
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);

    return () => {
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("keyup", onKey);
        canvas.removeEventListener("pointerdown", onPointerDown);
        canvas.removeEventListener("pointermove", onPointerMove);
        canvas.removeEventListener("pointerup", onPointerUp);
        canvas.removeEventListener("pointercancel", onPointerUp);
        Object.assign(input, createInput());
    };
};
