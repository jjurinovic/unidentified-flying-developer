import { getContentIndex } from "@/contentful/content-index/fetch";
import { llmsIndex, type LlmsLink } from "@/contentful/content-index/normalize";
import { getSiteSettings } from "@/contentful/site-settings/fetch";
import { markdownResponse } from "@/lib/markdown-response";
import { markdownPath } from "@/lib/routes";
import { absoluteUrl } from "@/lib/site";

const section = (heading: string, links: LlmsLink[]) =>
    links.length === 0
        ? []
        : [
              `## ${heading}`,
              links
                  .map(({ title, path, description }) =>
                      description
                          ? `- [${title}](${absoluteUrl(markdownPath(path))}): ${description}`
                          : `- [${title}](${absoluteUrl(markdownPath(path))})`,
                  )
                  .join("\n"),
          ];

export const GET = async () => {
    const [{ header, footer, metadata }, index] = await Promise.all([
        getSiteSettings(),
        getContentIndex(),
    ]);
    const { pages, articles, missions } = llmsIndex(index);
    const description = metadata.description;

    const text = [
        `# ${header.siteName}`,
        footer.tagline ? `> ${footer.tagline}` : null,
        description && description !== footer.tagline ? description : null,
        ...section("Pages", pages),
        ...section("Articles", articles),
        ...section("Missions", missions),
    ]
        .filter(Boolean)
        .join("\n\n");

    return markdownResponse(text);
};
