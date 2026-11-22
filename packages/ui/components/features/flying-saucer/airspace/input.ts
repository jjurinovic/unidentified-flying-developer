export type Action = "left" | "right" | "up" | "down" | "beam" | "fire" | "boost";

export type Input = Record<Action, boolean>;

const KEYS: Record<string, Action> = {
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
    ArrowUp: "up",
    KeyW: "up",
    ArrowDown: "down",
    KeyS: "down",
    Space: "beam",
    KeyX: "fire",
    ShiftLeft: "boost",
    ShiftRight: "boost",
};

const isEditable = (target: EventTarget | null) =>
    target instanceof HTMLElement &&
    (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

export const createInput = (): Input => ({
    left: false,
    right: false,
    up: false,
    down: false,
    beam: false,
    fire: false,
    boost: false,
});

interface InputHandlers {
    onEscape: () => void;
    onBeam: () => void;
}

export const bindInput = (input: Input, { onEscape, onBeam }: InputHandlers) => {
    const onKey = (event: KeyboardEvent) => {
        if (isEditable(event.target)) {
            return;
        }

        if (event.code === "Escape") {
            onEscape();
            return;
        }
        const action = KEYS[event.code];

        if (!action) {
            return;
        }
        event.preventDefault();
        input[action] = event.type === "keydown";

        if (action === "beam") {
            onBeam();
        }
    };
    const reset = () => {
        Object.assign(input, createInput());
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("keyup", onKey);
    window.addEventListener("blur", reset);

    return () => {
        window.removeEventListener("keydown", onKey);
        window.removeEventListener("keyup", onKey);
        window.removeEventListener("blur", reset);
    };
};
