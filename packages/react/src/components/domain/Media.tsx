import { translateDS } from "../../localization";
import React, { useMemo, useState } from "react";
import { Icon } from "../../icons";

export interface MediaItem { id: string; name: string; url: string; type: "image" | "file" | "video"; size?: number; }
export interface MediaLibraryProps {
  items: MediaItem[];
  onSelect?: (item: MediaItem) => void;
  onDelete?: (item: MediaItem) => void;
  onUpload?: (files: FileList) => void;
  searchable?: boolean;
  accept?: string;
  className?: string;
}

export function MediaLibrary({
  items,
  onSelect,
  onDelete,
  onUpload,
  searchable = true,
  accept = "image/*",
  className,
}: MediaLibraryProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return items;
    return items.filter((item) => item.name.toLowerCase().includes(value));
  }, [items, query]);

  return (
    <div className={`sys-media-library ${className ?? ""}`}>
      {(searchable || onUpload) && (
        <div className="sys-media-toolbar">
          {searchable && (
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.currentTarget.value)}
              placeholder="ابحث في الوسائط…"
              aria-label="بحث في الوسائط"
            />
          )}
          {onUpload && (
            <label className="sys-media-upload">
              <Icon name="upload" size={16} />
              <span>رفع ملف</span>
              <input
                type="file"
                accept={accept}
                multiple
                hidden
                onChange={(event) => {
                  if (event.currentTarget.files?.length) onUpload(event.currentTarget.files);
                  event.currentTarget.value = "";
                }}
              />
            </label>
          )}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="sys-media-empty">
          <Icon name="image" size={32} />
          <span className="sys-media-empty-text">
            {items.length === 0 ? "لا توجد ملفات وسائط بعد" : "مفيش نتائج مطابقة للبحث"}
          </span>
        </div>
      ) : (
        <div className="sys-media-grid">
          {filtered.map((item) => (
            <div key={item.id} className="sys-media-card">
              <button type="button" className="sys-media-item" onClick={() => onSelect?.(item)}>
                {item.type === "image" ? (
                  <img src={item.url} alt={item.name} loading="lazy" />
                ) : (
                  <span className="sys-media-icon"><Icon name="file" size={20} /></span>
                )}
                <span className="sys-media-name">{item.name}</span>
              </button>
              {onDelete && (
                <button
                  type="button"
                  className="sys-media-delete"
                  aria-label={`حذف ${item.name}`}
                  onClick={() => onDelete(item)}
                >
                  <Icon name="trash" size={14} />{translateDS("حذف")}</button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
