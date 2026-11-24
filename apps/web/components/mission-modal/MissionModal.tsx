"use client";

import { Dialog } from "@ufd/ui/primitives/dialog/Dialog";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

interface MissionModalProps {
    title: string;
    children: ReactNode;
}

export const MissionModal = ({ title, children }: MissionModalProps) => {
    const router = useRouter();

    return (
        <Dialog title={title} onClose={router.back} closeLabel="Abort mission report">
            {children}
        </Dialog>
    );
};
