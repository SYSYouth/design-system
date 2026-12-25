export interface MentionUser {
  id: string;
  name: string;
  avatarUrl?: string;
  kind?: "user" | "ghost";
}

export function extractMentions(doc: any): MentionUser[] {
  const out: MentionUser[] = [];
  const walk = (node: any) => {
    if (!node) return;
    if (node.type === "mention" && node.attrs?.id) out.push({ id: node.attrs.id, name: node.attrs.label || node.attrs.id, avatarUrl: node.attrs.avatarUrl, kind: node.attrs.kind || "user" });
    (node.content || []).forEach(walk);
  };
  walk(doc);
  const seen = new Set<string>();
  return out.filter((m) => (seen.has(m.id) ? false : (seen.add(m.id), true)));
}