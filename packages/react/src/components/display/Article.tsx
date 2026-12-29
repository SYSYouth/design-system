import { translateDS } from "../../localization";
import React, { useState, useMemo } from "react";
import parse from "html-react-parser";
import { RichEditor, extractMentions, type MentionUser } from "../forms/RichEditor";
import { Button } from "../ui/Button";
import { Input } from "../forms/Input";
import { Combobox } from "../forms/Combobox";
import { sanitizeHtml } from "../../utils/sanitizeHtml";

export interface ArticleAuthor { id: string; name: string; avatarUrl?: string; role?: string; }
export interface ArticleMeta { id: string; title: string; html?: string; json?: any; author: ArticleAuthor; collaborators: ArticleAuthor[]; status: "draft" | "published" | "archived"; tags?: string[]; createdAt?: string; updatedAt?: string; }

export interface ArticleViewProps {
  article: ArticleMeta;
  /** ملخص/مقدمة تظهر تحت العنوان مباشرة. */
  subtitle?: React.ReactNode;
  mentioned: MentionUser[];
  permission?: "admin" | "editor" | "viewer";
  onEdit?: () => void;
  onDelete?: () => void;
  onPublish?: () => void;
  className?: string;
}

function CollabChip({ user, onRemove }: { user: ArticleAuthor; onRemove?: () => void }) {
  return (
    <span className="sys-collab-chip" title={user.name} style={{ gap: "var(--space-2)" }}>
      <span className="sys-collab-name">{user.name}</span>
      {onRemove && <button type="button" className="sys-collab-remove" aria-label={`إزالة ${user.name}`} onClick={onRemove}>×</button>}
    </span>
  );
}

export function ArticleView({ article, subtitle, mentioned, permission = "viewer", onEdit, onDelete, onPublish, className }: ArticleViewProps) {
  const canManage = permission === "admin";
  const canEdit = permission === "admin" || permission === "editor";
  return (
    <article className={`sys-article ${className ?? ""}`}>
      <header className="sys-article-header">
        <div className="sys-article-head-row">
          <div className="sys-article-main">
            <h1 className="sys-article-title">{article.title}</h1>
            {subtitle && <p className="sys-article-subtitle">{subtitle}</p>}
            <div className="sys-article-meta">
              <div className="sys-article-author">
                <div>
                  <div className="sys-article-author-name">{article.author.name}</div>
                  <div className="sys-article-author-role">{article.author.role || "مؤلف"}</div>
                </div>
              </div>
              {article.collaborators.length > 0 && (
                <div className="sys-article-collabs">
                  <span className="sys-article-collabs-label">المتعاونون:</span>
                  {article.collaborators.map((c) => (
                    <CollabChip key={c.id} user={c} />
                  ))}
                </div>
              )}
              {article.status !== "published" && (
                <div className="sys-article-status"><span className={`sys-status-pill is-${article.status}`}>{article.status === "draft" ? translateDS("مسودة") : translateDS("مؤرشف")}</span></div>
              )}
            </div>
          </div>
          {canEdit && (
            <div className="sys-article-actions">
              <Button type="button" size="sm" variant="outline" onClick={onEdit}>{translateDS("تعديل")}</Button>
              {canManage && article.status !== "published" && <Button type="button" size="sm" variant="primary" onClick={onPublish}>نشر</Button>}
              {canManage && <Button type="button" size="sm" variant="outline" danger onClick={onDelete}>{translateDS("حذف")}</Button>}
            </div>
          )}
        </div>
      </header>
      <div className="sys-article-body">{parse(sanitizeHtml(article.html || ""))}</div>
      <aside className="sys-article-sidebar">
        {mentioned.length > 0 && (
          <details className="sys-article-sidebar-block" open={mentioned.length <= 6}>
            <summary>المذكورون ({mentioned.length})</summary>
            <ul className="sys-mention-people">
              {mentioned.map((m) => (
                <li key={m.id}>
                  <span>{m.name}</span>
                  {m.kind === "ghost" && <span className="sys-mention-badge">منشن فقط</span>}
                </li>
              ))}
            </ul>
          </details>
        )}
        {article.tags && article.tags.length > 0 && (
          <div className="sys-article-sidebar-block">
            <h4 className="sys-sidebar-title">الوسوم</h4>
            <div className="sys-tag-row">{article.tags.map((t) => <span key={t} className="sys-tag">{t}</span>)}</div>
          </div>
        )}
      </aside>
    </article>
  );
}

export interface ArticleEditorProps {
  initial?: Partial<ArticleMeta>;
  users: ArticleAuthor[];
  mentionUsers: MentionUser[];
  onCreateGhostMention?: (name: string) => MentionUser | Promise<MentionUser>;
  onSave: (data: { title: string; json: any; html: string; collaboratorIds: string[]; mentioned: MentionUser[] }) => void | Promise<void>;
  onCancel?: () => void;
  permission?: "admin" | "editor" | "viewer";
}

export function ArticleEditor({ initial, users, mentionUsers, onCreateGhostMention, onSave, onCancel, permission }: ArticleEditorProps) {
  const [title, setTitle] = useState(initial?.title || "");
  const [collabIds, setCollabIds] = useState<string[]>(initial?.collaborators?.map((c) => c.id) || []);
  const [selectedCollabId, setSelectedCollabId] = useState<string | undefined>(undefined);
  const [html, setHtml] = useState(initial?.html || "");
  const [json, setJson] = useState<any>(initial?.json || null);
  const [mentioned, setMentioned] = useState<MentionUser[]>([]);
  const [saving, setSaving] = useState(false);

  const collaborators = useMemo(() => users.filter((u) => collabIds.includes(u.id)), [users, collabIds]);

  const toggleCollab = (id: string) => {
    setCollabIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="sys-article-editor">
      <Input size="lg" placeholder="عنوان المقال" value={title} onChange={(e) => setTitle(e.target.value)} className="sys-article-title-input" />
      <div className="sys-article-editor-collabs">
        <label>المتعاونون</label>
        <Combobox
          options={users.map((u) => ({ value: u.id, label: u.name }))}
          value={selectedCollabId}
          onChange={(v) => { if (v) toggleCollab(v); setSelectedCollabId(undefined); }}
          placeholder="ابحث عن متعاون…"
          className="sys-collab-combobox"
        />
        <div className="sys-collab-chips">
          {collaborators.map((c) => (
            <span key={c.id} className="sys-collab-chip sys-collab-chip-selected" title={c.name}>
              {c.avatarUrl ? <img src={c.avatarUrl} alt="" className="sys-avatar sys-avatar-sm" /> : <span className="sys-avatar is-fallback sys-avatar-sm">{c.name.slice(0, 1)}</span>}
              {c.name}
              <button type="button" className="sys-collab-remove" aria-label={`إزالة ${c.name}`} onClick={() => toggleCollab(c.id)}>×</button>
            </span>
          ))}
        </div>
      </div>
      <RichEditor
        value={html}
        dir="rtl"
        mentionUsers={mentionUsers}
        onCreateGhostMention={onCreateGhostMention}
        onChange={(h, j) => { setHtml(h); setJson(j); setMentioned(extractMentions(j)); }}
        placeholder="اكتب المقال… استخدم @ لمنشن شخص"
        className="sys-article-rich-editor"
      />
      <div className="sys-article-editor-footer">
        {mentioned.length > 0 && <span className="sys-muted">المذكورون: {mentioned.length}</span>}
        <div className="sys-row-actions sys-footer-actions">
          {onCancel && <Button type="button" size="sm" variant="outline" onClick={onCancel}>{translateDS("إلغاء")}</Button>}
          <Button type="button" size="sm" variant="primary" disabled={saving || !title.trim()} onClick={async () => {
            setSaving(true);
            try { await onSave({ title, json, html, collaboratorIds: collabIds, mentioned }); } finally { setSaving(false); }
          }}>{saving ? "…" : translateDS("حفظ")}</Button>
        </div>
      </div>
    </div>
  );
}
