import { ViewTransition, type ReactNode } from "react";

interface AbductionTransitionProps {
    children: ReactNode;
}

export const AbductionTransition = ({ children }: AbductionTransitionProps) => (
    <ViewTransition enter="abduct-in" exit="abduct-out" default="none">
        {children}
    </ViewTransition>
);
