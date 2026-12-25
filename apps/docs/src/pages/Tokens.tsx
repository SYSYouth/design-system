import React, { useEffect, useState } from "react";
import { Text, Title } from "@mantine/core";
import { useMode } from "@sys/react";
import { PageHeader } from "../components/docs";

function readVar(name: string): string {
  const el = document.querySelector(".theme-root") || document.documentElement;
  return getComputedStyle(el).getPropertyValue(name).trim();
}

const COLOR_ROLES = [
  "primary", "on-primary", "primary-container", "on-primary-container",
  "secondary", "on-secondary", "secondary-container", "on-secondary-container",
  "tertiary", "on-tertiary", "tertiary-container", "on-tertiary-container",
  "error", "on-error", "error-container", "on-error-container",
  "surface", "on-surface", "surface-variant", "on-surface-variant",
  "surface-container-lowest", "surface-container-low", "surface-container",
  "surface-container-high", "surface-container-highest",
  "outline", "outline-variant", "inverse-surface", "inverse-on-surface", "inverse-primary",
];
const TYPE = ["display-large", "display-medium", "display-small", "headline-large", "headline-medium", "headline-small", "title-large", "title-medium", "title-small", "body-large", "body-medium", "body-small", "label-large", "label-medium", "label-small"];
const SPACING = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16];
const RADII = ["none", "xs", "sm", "md", "lg", "xl", "full"];
const ELEV = ["level0", "level1", "level2", "level3", "level4", "level5"];
const MOTION = ["instant", "fast", "standard", "entrance", "hero"];
const Z = ["base", "dropdown", "sticky", "overlay", "modal", "toast"];

/** قيم الظل مكتوبة بأربع طبقات rgba (~90 حرفًا) فتنكسر في أسطر كثيرة. */
function shortShadow(value: string): string {
  // نستبدل الألوان أولًا ثم نقسّم على الفواصل — وإلا فاصلة rgba() تُقسّم الطبقة
  return value
    .replace(/rgba?\([^)]*\)/g, "…")
    .split(",")
    .map((layer) => layer.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join(" · ");
}

interface RowProps {
  token: string;
  value: string;
  /** صبغة اللون: تظهر قبل القيمة في صف flex منضبط */
  swatch?: boolean;
  preview?: React.ReactNode;
  /** قيم طويلة (ظلال) يُسمح لها بالالتفاف على الجوال */
  wrapValue?: boolean;
}

function Row({ token, value, swatch, preview, wrapValue }: RowProps) {
  return (
    <tr>
      <td>
        <code>{token}</code>
      </td>
      <td>
        <span className="doc-token-value">
          {swatch && (
            <span className="doc-swatch-chip" style={{ background: value }} title={value} aria-hidden="true" />
          )}
          <code className={wrapValue ? "doc-token-code--wrap" : undefined}>{value}</code>
        </span>
      </td>
      {preview !== undefined && <td className="doc-token-preview">{preview}</td>}
    </tr>
  );
}

function Table({
  title,
  withPreview,
  wideValue,
  children,
}: {
  title: string;
  withPreview?: boolean;
  /** عمود قيمة أعرض (قيم الظلال المركّبة) */
  wideValue?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className="doc-section">
      <Title order={2} className="doc-h2">
        {title}
      </Title>
      <div className="doc-props">
        <table
          className={[
            "doc-token-table",
            withPreview ? "doc-token-table--preview" : "",
            wideValue ? "doc-token-table--wide" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <thead>
            <tr>
              <th>التوكن</th>
              <th>القيمة</th>
              {withPreview && <th>المعاينة</th>}
            </tr>
          </thead>
          <tbody>{children}</tbody>
        </table>
      </div>
    </section>
  );
}

export function TokensPage() {
  const { mode } = useMode();
  const [, setTick] = useState(0);
  useEffect(() => setTick((t) => t + 1), [mode]);

  return (
    <>
      <PageHeader
        title="التوكنات"
        purpose="مرجع مضغوط لأسماء وقيم التوكنات (ref / sys / comp). للشرح المرئي راجع صفحات الأسس."
        category="Tokens"
      />

      <Table title="أدوار الألوان">
        {COLOR_ROLES.map((r) => (
          <Row key={r} token={`--sys-color-${r}`} value={readVar(`--sys-color-${r}`)} swatch />
        ))}
      </Table>

      <Table title="الطباعة" withPreview>
        {TYPE.map((t) => {
          const size = readVar(`--sys-typescale-${t}-font-size`);
          const weight = Number(readVar(`--sys-typescale-${t}-font-weight`)) || 400;
          const lh = readVar(`--sys-typescale-${t}-line-height`);
          return (
            <Row
              key={t}
              token={`--sys-typescale-${t}-font-size`}
              value={size}
              preview={
                <span className="doc-type-sample" style={{ fontSize: size, fontWeight: weight, lineHeight: lh || 1.2 }}>
                  مبادرة
                </span>
              }
            />
          );
        })}
      </Table>

      <Table title="المسافات" withPreview>
        {SPACING.map((s) => {
          const v = readVar(`--sys-space-${s}`);
          return (
            <Row key={`s${s}`} token={`--sys-space-${s}`} value={v} preview={<span className="doc-space-bar" style={{ width: v }} />} />
          );
        })}
      </Table>

      <Table title="الأشكال" withPreview>
        {RADII.map((r) => {
          const v = readVar(`--sys-radius-${r}`);
          return (
            <Row key={`r${r}`} token={`--sys-radius-${r}`} value={v} preview={<span className="doc-shape-sample" style={{ borderRadius: v }} />} />
          );
        })}
      </Table>

      <Table title="الظلال" withPreview wideValue>
        {ELEV.map((e) => {
          const v = readVar(`--sys-elevation-${e}`);
          return (
            <Row
              key={`e${e}`}
              token={`--sys-elevation-${e}`}
              value={v === "none" ? "none" : shortShadow(v)}
              wrapValue
              preview={<span className="doc-elev-sample" style={{ boxShadow: v }} />}
            />
          );
        })}
      </Table>

      <Table title="الحركة" withPreview>
        {MOTION.map((m) => {
          const v = readVar(`--sys-motion-${m}`);
          return (
            <Row
              key={`m${m}`}
              token={`--sys-motion-${m}`}
              value={v}
              preview={
                <span className="doc-motion-track" aria-hidden="true">
                  <span className="doc-motion-dot" style={{ animationDuration: v }} />
                </span>
              }
            />
          );
        })}
      </Table>

      <Table title="الطبقات (z-index)">
        {Z.map((z) => (
          <Row key={z} token={`--sys-z-${z}`} value={readVar(`--sys-z-${z}`)} />
        ))}
      </Table>

      <Text c="dimmed" fz="sm" mt="sm">
        المصدر: <code>packages/styles/tokens/*.json</code> → <code>tokens.css</code> عبر Style Dictionary.
      </Text>
    </>
  );
}
