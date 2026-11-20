import { getLlmsIndex } from "@/contentful/llms/fetch";
import type { LlmsLink } from "@/contentful/llms/normalize";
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
    const [{ header, footer, metadata }, { pages, articles }] = await Promise.all([
        getSiteSettings(),
        getLlmsIndex(),
    ]);
    const description = metadata.description;

    const text = [
        `# ${header.siteName}`,
        footer.tagline ? `> ${footer.tagline}` : null,
        description && description !== footer.tagline ? description : null,
        ...section("Pages", pages),
        ...section("Articles", articles),
    ]
        .filter(Boolean)
        .join("\n\n");

    return markdownResponse(text);
};
