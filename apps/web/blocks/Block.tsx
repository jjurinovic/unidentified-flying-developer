import type { BlockReference } from "@/contentful/page/normalize";
import { blockComponents } from "./registry";

export const Block = ({ typename, id }: BlockReference) => {
    const Component = blockComponents[typename];
    return <Component id={id} />;
};
