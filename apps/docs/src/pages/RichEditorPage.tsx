import React, { useState } from "react";
import { Text } from "@mantine/core";
import { Card, CardContent, CardHeader } from "@sys/react";
import { RichEditor, extractMentions, type MentionUser } from "@sys/react";
import { PageHeader } from "../components/docs";

const USERS: MentionUser[] = [
  { id: "u1", name: "أحمد علي", avatarUrl: undefined },
  { id: "u2", name: "سارة محمد" },
  { id: "u3", name: "محمود حسن" },
];

export function RichEditorPage() {
  const [html, setHtml] = useState("");
  const [json, setJson] = useState<any>(null);
  const [ghosts, setGhosts] = useState<MentionUser[]>([]);
  const allUsers = [...USERS, ...ghosts];
  return (
    <>
      <PageHeader title="محرر نصوص" purpose="محرر غني (Tiptap): تنسيق، منشن @، صور، جداول." category="Patterns" />
      <Card variant="default" padding="md">
        <CardHeader title="المحرر" subtitle="استخدم @ للمنشن. الأزرار تستخدم أيقونات Lucide." />
        <CardContent>
          <RichEditor
            value={html}
            onChange={(h, j) => { setHtml(h); setJson(j); }}
            mentionUsers={allUsers}
            onCreateGhostMention={async (name) => {
              const g = { id: `ghost-${Date.now()}`, name, kind: "ghost" as const };
              setGhosts((prev) => [...prev, g]);
              return g;
            }}
          />
          <Text fz="sm" c="dimmed" mt="md">عدد المنشنات: {json ? extractMentions(json).length : 0}</Text>
        </CardContent>
      </Card>
    </>
  );
}