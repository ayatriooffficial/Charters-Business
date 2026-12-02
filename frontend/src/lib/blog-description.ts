import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";

const markdown = unified().use(remarkParse).use(remarkGfm);
const DESCRIPTION_LIMIT = 155;

interface MarkdownNode {
  type: string;
  value?: string;
  alt?: string | null;
  children?: MarkdownNode[];
}

function readText(node: MarkdownNode): string {
  switch (node.type) {
    case "code":
    case "definition":
    case "html":
    case "table":
    case "thematicBreak":
      return "";
    case "break":
      return " ";
    case "image":
    case "imageReference":
      return node.alt ?? "";
    default:
      return node.value ?? node.children?.map(readText).join(
        node.type === "paragraph" || node.type === "heading" || node.type === "link" ||
        node.type === "linkReference" || node.type === "emphasis" || node.type === "strong" ||
        node.type === "delete" ? "" : " ",
      ) ?? "";
  }
}

export function getBlogDescription(content: string): string {
  const withoutHtml = content
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<(script|style|table)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, " ")
    .replace(/<\/?(?:p|div|section|article|h[1-6]|br|li|ul|ol|hr|blockquote)\b[^>]*>/gi, "\n")
    .replace(/<\/?[a-z][\w-]*(?:\s+(?:"[^"]*"|'[^']*'|[^'">])*)?\s*\/?>/gi, "");

  const plainText = readText(markdown.parse(withoutHtml)).replace(/\s+/g, " ").trim();
  if (plainText.length <= DESCRIPTION_LIMIT) return plainText;

  const boundary = plainText.lastIndexOf(" ", DESCRIPTION_LIMIT - 1);
  return boundary > 0 ? `${plainText.slice(0, boundary)}…` : "…";
}
