import type { Preview } from "@storybook/nextjs-vite";
import "../styles/global.scss";

const preview: Preview = {
    parameters: {
        layout: "padded",
        backgrounds: { disabled: true },
        a11y: { test: "error" },
    },
    tags: ["autodocs"],
};

export default preview;
