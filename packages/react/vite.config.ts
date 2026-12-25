import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  plugins: [
    react(),
    dts({ rollupTypes: true, insertTypesEntry: true }),
  ],
  build: {
    lib: {
      entry: {
        index: resolve(dir, "src/index.ts"),
        "volunteer-form": resolve(dir, "src/volunteer-form.ts"),
      },
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "lucide-react",
        "@mantine/core",
        "@mantine/hooks",
        "@mantine/form",
        "@mantine/notifications",
        "@mantine/charts",
        "recharts",
        "@tiptap/react",
        "@tiptap/pm",
        "@tiptap/starter-kit",
        "@tiptap/extension-image",
        "@tiptap/extension-link",
        "@tiptap/extension-mention",
        "@tiptap/extension-placeholder",
        "@tiptap/extension-table",
        "@tiptap/extension-underline",
        "tippy.js",
      ],
      output: {
        // اترك Rollup يقسّم تلقائيًا: المكوّنات المعاد تصديرها من index.js تبقى
        // مشتركة، والمكوّنات الثقيلة تُحمَّل فقط من نقاط الدخول/الاستيراد الديناميكي.
      },
    },
    minify: true,
    sourcemap: true,
    target: "es2022",
  },
});