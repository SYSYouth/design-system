import React, { Suspense } from "react";
import { type RichEditorProps } from "./RichEditorImpl";
export type { RichEditorProps } from "./RichEditorImpl";
export type { MentionUser } from "./richEditorUtils";
export { extractMentions } from "./richEditorUtils";

const RichEditorImpl = React.lazy(() => import("./RichEditorImpl"));

function RichEditorSkeleton() {
  return (
    <div className="sys-rich-editor-skeleton" style={{ padding: "var(--space-3)", display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
      <div style={{ height: "var(--space-8)", background: "var(--site-card-alt)", borderRadius: "var(--radius-md)", animation: "pulse 1.5s ease-in-out infinite" }} />
      <div style={{ height: "var(--space-6)", background: "var(--site-card-alt)", borderRadius: "var(--radius-md)", animation: "pulse 1.5s ease-in-out infinite" }} />
      <div style={{ height: "var(--space-6)", background: "var(--site-card-alt)", borderRadius: "var(--radius-md)", animation: "pulse 1.5s ease-in-out infinite", width: "80%" }} />
    </div>
  );
}

export function RichEditor(props: RichEditorProps) {
  return (
    <Suspense fallback={<RichEditorSkeleton />}>
      <RichEditorImpl {...props} />
    </Suspense>
  );
}