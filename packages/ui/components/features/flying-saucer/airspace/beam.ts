import type { Flight, Size } from "./flight";

const BEAM_LENGTH = 240;
const BEAM_SAMPLE_INTERVAL = 0.1;
const ABDUCT_TIME = 1.2;
const ABDUCT_DURATION = 500;
const ABDUCT_RETURN_MS = 3000;
const SETTLE_EASING = "cubic-bezier(0.3, 1.6, 0.6, 1)";
const ABDUCTABLE =
    "h1, h2, h3, h4, p, li, img, svg, a, button, blockquote, figure, time, dt, dd, label";

interface Lifted {
    animation: Animation;
    time: number;
}

interface Abducted {
    animation: Animation;
    timer: number;
}

const lift = (element: Element) =>
    element.animate(
        [
            { translate: "0 0", rotate: "0deg" },
            { translate: "0 -6px", rotate: "-1.5deg" },
            { translate: "0 -10px", rotate: "1.5deg" },
        ],
        {
            duration: 700,
            iterations: Infinity,
            direction: "alternate",
            easing: "ease-in-out",
            composite: "add",
        },
    );

const drop = (element: Element, animation: Animation) => {
    animation.cancel();
    element.animate([{ translate: "0 -10px" }, { translate: "0 0" }], {
        duration: 400,
        easing: SETTLE_EASING,
        composite: "add",
    });
};

export const createBeam = (ignore: Element[], size: Size) => {
    const lifted = new Map<Element, Lifted>();
    const abducted = new Map<Element, Abducted>();
    let sampleTimer = 0;

    const release = (keep: Set<Element> = new Set()) => {
        for (const [element, item] of lifted) {
            if (!keep.has(element)) {
                drop(element, item.animation);
                lifted.delete(element);
            }
        }
    };

    const restore = (element: Element) => {
        const item = abducted.get(element);

        if (!item) {
            return;
        }
        window.clearTimeout(item.timer);
        item.animation.cancel();
        abducted.delete(element);
        element.animate([{ transform: "scale(0)" }, { transform: "none" }], {
            duration: 500,
            easing: SETTLE_EASING,
            composite: "add",
        });
    };

    const abduct = (element: Element, flight: Flight) => {
        const bounds = element.getBoundingClientRect();
        const dx = flight.x + size.width / 2 - (bounds.left + bounds.width / 2);
        const dy = flight.y + size.height / 2 - (bounds.top + bounds.height / 2);
        for (const [other, related] of lifted) {
            if (other.contains(element) || element.contains(other)) {
                related.animation.cancel();
                lifted.delete(other);
            }
        }
        const animation = element.animate(
            [
                { transform: "none" },
                { transform: `translate(${dx}px, ${dy}px) scale(0) rotate(360deg)` },
            ],
            {
                duration: ABDUCT_DURATION,
                easing: "ease-in",
                fill: "forwards",
                composite: "add",
            },
        );
        const timer = window.setTimeout(() => restore(element), ABDUCT_RETURN_MS);
        abducted.set(element, { animation, timer });
    };

    const isAbducted = (element: Element) =>
        [...abducted.keys()].some((other) => other.contains(element) || element.contains(other));

    const sample = (flight: Flight) => {
        const targets = new Set<Element>();
        const centerX = flight.x + size.width / 2;
        const top = flight.y + size.height;
        for (let offset = 24; offset <= BEAM_LENGTH; offset += 36) {
            const spread = (offset / BEAM_LENGTH) * size.width * 0.4;
            for (const x of [centerX - spread, centerX, centerX + spread]) {
                const hit = document.elementFromPoint(x, top + offset)?.closest(ABDUCTABLE);

                if (
                    hit &&
                    !ignore.some((element) => element.contains(hit)) &&
                    !isAbducted(hit) &&
                    hit.getBoundingClientRect().height < window.innerHeight * 0.6
                ) {
                    targets.add(hit);
                }
            }
        }
        release(targets);
        for (const target of targets) {
            if (!lifted.has(target)) {
                lifted.set(target, { animation: lift(target), time: 0 });
            }
        }
    };

    const update = (flight: Flight, dt: number) => {
        sampleTimer -= dt;

        if (sampleTimer <= 0) {
            sample(flight);
            sampleTimer = BEAM_SAMPLE_INTERVAL;
        }
        for (const [element, item] of lifted) {
            item.time += dt;

            if (item.time >= ABDUCT_TIME) {
                abduct(element, flight);
            }
        }
    };

    const resample = () => {
        sampleTimer = 0;
    };

    const stop = () => {
        release();
        for (const element of [...abducted.keys()]) {
            restore(element);
        }
    };

    return { update, release: () => release(), resample, stop };
};
