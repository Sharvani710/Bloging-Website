export function buildSummary(content: string) {
  const plainText = content.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return plainText.split(" ").slice(0, 40).join(" ") + (plainText.length > 220 ? "..." : "");
}