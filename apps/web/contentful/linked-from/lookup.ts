import { queryContentful } from "../shared/client";
import { AssetArticleLinksQuery, FocalImageArticleLinksQuery } from "./query";

const ASSET_TYPES = new Set(["Asset", "DeletedAsset"]);
const FOCAL_IMAGE_CONTENT_TYPE = "imageWithFocalPoint";
const LINKS_LIMIT = 20;

export interface ChangedEntity {
    id: string;
    type?: string;
    contentTypeId?: string;
}

const assetIsOnArticleCards = async (id: string) => {
    const data = await queryContentful(AssetArticleLinksQuery, {
        id,
        linksLimit: LINKS_LIMIT,
        preview: false,
    });
    const images = data.asset?.linkedFrom?.imageWithFocalPointCollection;

    if (!images || images.total > images.items.length) {
        return true;
    }

    return images.items.some((image) => (image?.linkedFrom?.articleCollection?.total ?? 0) > 0);
};

const focalImageIsOnArticleCards = async (id: string) => {
    const data = await queryContentful(FocalImageArticleLinksQuery, { id, preview: false });
    const articles = data.imageWithFocalPoint?.linkedFrom?.articleCollection;
    return !articles || articles.total > 0;
};

export const isOnArticleCards = async ({
    id,
    type,
    contentTypeId,
}: ChangedEntity): Promise<boolean> => {
    try {
        if (type && ASSET_TYPES.has(type)) {
            return await assetIsOnArticleCards(id);
        }

        if (contentTypeId === FOCAL_IMAGE_CONTENT_TYPE) {
            return await focalImageIsOnArticleCards(id);
        }
        return false;
    } catch (error) {
        console.error(error);
        return true;
    }
};
