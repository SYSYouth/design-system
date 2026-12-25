import React, { useRef, useState } from "react";
import { Button } from "../ui/Button";
import { Text } from "@mantine/core";

export interface ContentImporterProps { onImport: (rows: any[]) => void; className?: string; }

export function ContentImporter({ onImport, className }: ContentImporterProps) {
  const ref = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);
  const handle = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = String(reader.result || "");
        if (file.name.endsWith(".json")) {
          const json = JSON.parse(text); onImport(Array.isArray(json) ? json : [json]);
        } else {
          const lines = text.trim().split("\n");
          const header = lines[0].split(",").map((h) => h.trim());
          const rows = lines.slice(1).map((line) => {
            const vals = line.split(",");
            const obj: any = {};
            header.forEach((h, i) => (obj[h] = (vals[i] || "").trim()));
            return obj;
          });
          onImport(rows);
        }
        setError(null);
      } catch (e) { setError("فشل التحليل: " + (e as Error).message); }
    };
    reader.readAsText(file);
  };
  return (
    <div className={`sys-content-importer ${className ?? ""}`}>
      <input ref={ref} type="file" accept=".csv,.json" style={{ display: "none" }} onChange={(e) => e.target.files && handle(e.target.files[0])} />
      <Button type="button" variant="primary" size="sm" onClick={() => ref.current?.click()}>استيراد CSV/JSON</Button>
      {error && <Text fz="xs" c="red" mt="xs">{error}</Text>}
    </div>
  );
}