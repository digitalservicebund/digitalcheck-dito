import { withBase } from "@/utils/path";
import type { Renderer, Tokens } from "marked";
import { marked, Marked } from "marked";
import { twMerge } from "tailwind-merge";

export type RichTextProps = {
  markdown: string;
  className?: string;
  rendererOptions?: Partial<Renderer>;
  tagName?: string;
};

const RichText = ({
  markdown,
  className,
  rendererOptions,
  tagName = "div",
  ...props
}: RichTextProps) => {
  const Tag = tagName as keyof React.JSX.IntrinsicElements;
  const extension = {
    useNewRenderer: true,
    renderer: {
      link(token: Tokens.Link) {
        const { href } = token;
        // Root-relative links need the base path (e.g. on preview deployments)
        const raw =
          href.startsWith("/") && !href.startsWith("//")
            ? token.raw.replace(`](${href}`, `](${withBase(href)}`)
            : token.raw;
        // render the link with the default renderer or a renderer that has overridden it
        return marked.parseInline(raw) as string;
      },
      ...rendererOptions,
    },
  };

  const newMarked = new Marked(extension);
  const html = newMarked.parse(markdown);

  return html ? (
    <Tag
      {...props}
      className={twMerge("space-y-8", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  ) : null;
};

export default RichText;
