import React, { useState } from "react";
import { Button, Card, CardContent, CardHeader } from "@sys/react";
import { ArticleView, ArticleEditor, type ArticleMeta, type MentionUser } from "@sys/react";
import { PageHeader } from "../components/docs";

const USERS = [{ id: "u1", name: "أحمد علي", role: "مؤلف" }, { id: "u2", name: "سارة محمد", role: "محرر" }];
const MENTIONS: MentionUser[] = [{ id: "u1", name: "أحمد علي" }, { id: "u2", name: "سارة محمد" }];

const INIT: ArticleMeta = {
  id: "a1", title: "عنوان مقال تجريبي", html: "<p>محتوى المقال…</p>",
  author: { id: "u1", name: "أحمد علي", role: "مؤلف" },
  collaborators: [{ id: "u2", name: "سارة محمد", role: "محرر" }],
  status: "draft", tags: ["تجربة", "توثيق"],
};

export function ArticlePageDemo() {
  const [article, setArticle] = useState<ArticleMeta>(INIT);
  const [editing, setEditing] = useState(false);
  const [mentioned, setMentioned] = useState<MentionUser[]>([]);
  if (editing) {
    return (
      <>
        <PageHeader title="تعديل مقال" purpose="تحرير مقال" category="Patterns" />
        <Card variant="default" padding="md">
          <CardHeader title="تعديل مقال" subtitle="ArticleEditor" />
          <CardContent>
            <ArticleEditor
              initial={article}
              users={USERS}
              mentionUsers={MENTIONS}
              onSave={async (d) => { setArticle({ ...article, title: d.title, html: d.html, json: d.json }); setEditing(false); }}
              onCancel={() => setEditing(false)}
              permission="admin"
            />
          </CardContent>
        </Card>
      </>
    );
  }
  return (
    <>
      <PageHeader title="صفحة مقال" purpose="عرض مقال" category="Patterns" />
      <Card variant="default" padding="md">
        <CardHeader title={article.title} subtitle="ArticleView" />
        <CardContent>
          <ArticleView article={article} mentioned={mentioned} permission="admin" onEdit={() => setEditing(true)} />
        </CardContent>
      </Card>
    </>
  );
}