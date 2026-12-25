import React, { useRef, useState } from "react";

export interface UploadProps {
  accept?: string;
  multiple?: boolean;
  maxSizeMB?: number;
  onFiles: (files: File[]) => void;
  className?: string;
  hint?: string;
}
export function Upload({ accept, multiple, maxSizeMB, onFiles, className, hint }: UploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handle = (files: FileList | null) => {
    if (!files) return;
    const arr = Array.from(files);
    if (maxSizeMB) {
      const tooBig = arr.find((f) => f.size > maxSizeMB * 1024 * 1024);
      if (tooBig) { setError(`الملف ${tooBig.name} أكبر من ${maxSizeMB}MB`); return; }
    }
    setError(null);
    onFiles(arr);
  };

  return (
    <div
      className={`sys-upload${dragging ? " is-dragging" : ""} ${className ?? ""}`}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => { e.preventDefault(); setDragging(false); handle(e.dataTransfer.files); }}
      onClick={() => inputRef.current?.click()}
    >
      <input ref={inputRef} type="file" accept={accept} multiple={multiple} style={{ display: "none" }} onChange={(e) => handle(e.target.files)} />
      <div className="sys-upload-icon">⬆</div>
      <div className="sys-upload-text">اسحب وأفلت الملفات هنا أو انقر للاختيار</div>
      {hint && <div className="sys-upload-hint">{hint}</div>}
      {error && <div className="sys-upload-error">{error}</div>}
    </div>
  );
}