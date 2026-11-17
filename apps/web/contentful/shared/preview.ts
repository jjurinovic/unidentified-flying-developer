import { draftMode } from "next/headers";

export const isPreview = async (): Promise<boolean> => {
    const { isEnabled } = await draftMode();
    return isEnabled;
};
