import { translateDS } from "../../localization";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useEditor, EditorContent, ReactRenderer } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Mention from "@tiptap/extension-mention";
import tippy, { type Instance as TippyInstance } from "tippy.js";
import { Icon } from "../../icons";
import { Button } from "../ui/Button";
import { Input } from "./Input";

import type { MentionUser } from "./richEditorUtils";
export type { MentionUser } from "./richEditorUtils";

export interface RichEditorProps {
  value?: string;
  onChange?: (html: string, json: any) => void;
  placeholder?: string;
  dir?: "rtl" | "ltr" | "auto";
  readOnly?: boolean;
  minHeight?: number;
  mentionUsers?: MentionUser[];
  onCreateGhostMention?: (name: string) => MentionUser | Promise<MentionUser>;
  className?: string;
}

const MentionList = React.forwardRef<any, {
  items: MentionUser[];
  command: (item: MentionUser) => void;
  onCreateGhost?: (name: string) => void;
  query: string;
}>((props, ref) => {
  const [index, setIndex] = useState(0);
  useEffect(() => setIndex(0), [props.items]);

  const select = (i: number) => {
    const item = props.items[i];
    if (item) props.command(item);
  };

  React.useImperativeHandle(ref, () => ({
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key === "ArrowUp") { setIndex((i) => (i + props.items.length - 1) % Math.max(1, props.items.length)); return true; }
      if (event.key === "ArrowDown") { setIndex((i) => (i + 1) % Math.max(1, props.items.length)); return true; }
      if (event.key === "Enter") { select(index); return true; }
      return false;
    },
  }), [props.items, index]);

  return (
    <div className="sys-mention-list">
      {props.items.length === 0 && !props.query && <div className="sys-mention-empty">اكتب اسمًا للبحث…</div>}
      {props.items.length === 0 && props.query && (
        <button type="button" className="sys-mention-item" onMouseDown={(e) => { e.preventDefault(); props.onCreateGhost?.(props.query); }}>
          <span className="sys-mention-avatar is-ghost">+</span>
          <span>إنشاء منشن: “{props.query}”</span>
        </button>
      )}
      {props.items.map((item, i) => (
        <button
          type="button"
          key={item.id}
          className={`sys-mention-item${i === index ? " is-active" : ""}`}
          onMouseDown={(e) => { e.preventDefault(); select(i); }}
        >
          {item.avatarUrl ? (
            <img src={item.avatarUrl} alt="" className="sys-mention-avatar" />
          ) : (
            <span className={`sys-mention-avatar${item.kind === "ghost" ? " is-ghost" : ""}`}>{item.name.slice(0, 1)}</span>
          )}
          <span className="sys-mention-name">{item.name}</span>
          {item.kind === "ghost" && <span className="sys-mention-badge">منشن فقط</span>}
        </button>
      ))}
    </div>
  );
});

function buildMentionSuggestion(users: MentionUser[], onCreateGhost?: (name: string) => Promise<MentionUser>) {
  return {
    items: ({ query }: { query: string }) =>
      users.filter((u) => u.name.toLowerCase().includes(query.toLowerCase())).slice(0, 8),
    render: () => {
      let component: ReactRenderer | null = null;
      let popup: TippyInstance[] = [];
      return {
        onStart: (props: any) => {
          component = new ReactRenderer(MentionList as any, { props: { ...props, onCreateGhost: async (q: string) => {
            if (!onCreateGhost) return;
            const u = await onCreateGhost(q);
            props.command({ id: u.id, label: u.name, avatarUrl: u.avatarUrl, kind: u.kind });
          } }, editor: props.editor });
          if (!props.clientRect) return;
          popup = tippy("body", { getReferenceClientRect: props.clientRect, appendTo: () => document.body, content: component.element, showOnCreate: true, interactive: true, trigger: "manual", placement: "bottom-start" });
        },
        onUpdate(props: any) { component?.updateProps({ ...props, onCreateGhost: async (q: string) => { if (!onCreateGhost) return; const u = await onCreateGhost(q); props.command({ id: u.id, label: u.name, avatarUrl: u.avatarUrl, kind: u.kind }); } }); if (props.clientRect) popup[0]?.setProps({ getReferenceClientRect: props.clientRect }); },
        onKeyDown(props: any) { if (props.event.key === "Escape") { popup[0]?.hide(); return true; } return (component?.ref as any)?.onKeyDown?.(props.event) ?? false; },
        onExit() { popup[0]?.destroy(); component?.destroy(); },
      };
    },
  };
}

export function RichEditor({ value, onChange, placeholder = "اكتب هنا…", dir = "rtl", readOnly, minHeight = 180, mentionUsers = [], onCreateGhostMention, className }: RichEditorProps) {
  const [linkMode, setLinkMode] = useState(false);
  const [linkValue, setLinkValue] = useState("");
  const [imageMode, setImageMode] = useState(false);
  const [imageValue, setImageValue] = useState("");
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [localUsers, setLocalUsers] = useState<MentionUser[]>(mentionUsers);
  useEffect(() => setLocalUsers(mentionUsers), [mentionUsers]);
  const usersRef = React.useRef<MentionUser[]>(mentionUsers);
  useEffect(() => { usersRef.current = localUsers; }, [localUsers]);

  const handleCreateGhost = useCallback(async (name: string) => {
    const created = onCreateGhostMention ? await onCreateGhostMention(name) : { id: `ghost-${Date.now()}`, name, kind: "ghost" as const };
    setLocalUsers((prev) => prev.some((u) => u.id === created.id) ? prev : [...prev, { ...created, name: created.name }]);
    return created;
  }, [onCreateGhostMention]);

  const editor = useEditor({
    extensions: [
      StarterKit.configure({ link: false, underline: false }),
      Underline,
      Link.configure({ openOnClick: false }),
      Image,
      Placeholder.configure({ placeholder }),
      Mention.configure({
        HTMLAttributes: { class: "sys-mention" },
        suggestion: buildMentionSuggestion(localUsers, handleCreateGhost) as any,
        renderLabel({ node }) { return `@${node.attrs.label ?? node.attrs.id}`; },
      }),
    ],
    content: value || "",
    editable: !readOnly,
    editorProps: { attributes: { class: "sys-rich-editor-content", dir, style: `min-height:${minHeight}px` } },
    onUpdate: ({ editor }) => onChange?.(editor.getHTML(), editor.getJSON()),
  });

  useEffect(() => {
    if (editor && value !== undefined && editor.getHTML() !== value) {
      editor.commands.setContent(value);
    }
  }, [value, editor]);

  if (!editor) return null;
  const Btn = ({ on, active, title, children }: any) => (
    <Button variant={active ? "primary" : "ghost"} size="xs" title={title} aria-pressed={active} onMouseDown={(e: any) => e.preventDefault()} onClick={() => on()}>{children}</Button>
  );

  return (
    <div className={`sys-rich-editor${readOnly ? " is-readonly" : ""} ${className ?? ""}`} dir={dir}>
      {!readOnly && (
        <div className="sys-rich-toolbar">
          <Btn on={() => editor.chain().focus().toggleBold().run()} active={editor.isActive("bold")} title="عريض"><b>B</b></Btn>
          <Btn on={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive("italic")} title="مائل"><i>I</i></Btn>
          <Btn on={() => editor.chain().focus().toggleUnderline().run()} active={editor.isActive("underline")} title="تحته خط"><u>U</u></Btn>
          <span className="sys-rich-sep" />
          <Btn on={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive("heading", { level: 2 })} title="عنوان">H2</Btn>
          <Btn on={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive("heading", { level: 3 })} title="عنوان فرعي">H3</Btn>
          <span className="sys-rich-sep" />
          <Btn on={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive("bulletList")} title="قائمة"><Icon name="list" size={14} /></Btn>
          <Btn on={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive("orderedList")} title="قائمة مرقمة"><Icon name="list-ordered" size={14} /></Btn>
          <Btn on={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive("blockquote")} title="اقتباس"><Icon name="quote" size={14} /></Btn>
          <Btn on={() => editor.chain().focus().insertContent("@").run()} active={false} title="منشن">@</Btn>
          <span className="sys-rich-sep" />
          <Btn on={() => { setLinkValue(editor.getAttributes("link").href || ""); setLinkMode(true); }} active={editor.isActive("link")} title="رابط"><Icon name="link" size={14} /></Btn>
          <Btn on={() => { setImageValue(""); setImageMode(true); }} active={false} title="صورة"><Icon name="image" size={14} /></Btn>
          <Btn on={() => editor.chain().focus().undo().run()} active={false} title={translateDS("تراجع")}><Icon name="undo" size={14} /></Btn>
          <Btn on={() => editor.chain().focus().redo().run()} active={false} title="إعادة"><Icon name="redo" size={14} /></Btn>
        </div>
      )}
      {linkMode && (
        <div className="sys-rich-dialog">
          <div className="sys-rich-dialog-input">
            <Input label="" value={linkValue} onChange={(e: any) => setLinkValue(e.target.value)} placeholder="https://..." />
          </div>
          <Button variant="primary" size="sm" onClick={() => { if (linkValue) editor.chain().focus().setLink({ href: linkValue }).run(); else editor.chain().focus().unsetLink().run(); setLinkMode(false); }}>{translateDS("حفظ")}</Button>
          <Button variant="outline" size="sm" onClick={() => setLinkMode(false)}>{translateDS("إلغاء")}</Button>
        </div>
      )}
      {imageMode && (
        <div className="sys-rich-dialog">
          <div className="sys-rich-dialog-input">
            <Input label="" value={imageValue} onChange={(e: any) => setImageValue(e.target.value)} placeholder="رابط الصورة" />
          </div>
          <Button variant="primary" size="sm" onClick={() => { if (imageValue) editor.chain().focus().setImage({ src: imageValue }).run(); setImageMode(false); }}>إضافة رابط</Button>
          <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>رفع صورة</Button>
          <input ref={fileInputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            const reader = new FileReader();
            reader.onload = () => { editor.chain().focus().setImage({ src: String(reader.result) }).run(); setImageMode(false); };
            reader.readAsDataURL(f);
          }} />
          <Button variant="outline" size="sm" onClick={() => setImageMode(false)}>{translateDS("إلغاء")}</Button>
        </div>
      )}
      <EditorContent editor={editor} />
    </div>
  );
}

export { extractMentions } from "./richEditorUtils";
export default RichEditor;
