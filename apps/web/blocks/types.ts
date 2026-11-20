import type { ReactNode } from "react";

export interface BlockProps {
    id: string;
}

export type BlockComponent = (props: BlockProps) => Promise<ReactNode>;

export type BlockMarkdown = (id: string) => Promise<string>;
