import React, { useEffect, useState } from "react";
import { Group, Text, Title } from "@mantine/core";
import { SYS_BRAND, SYS_INK, useMode } from "@sys/react";
import { PageHeader } from "../components/docs";

function readVar(name: string): string {
  const el = document.querySelector(".theme-root") || document.documentElement;
  return getComputedStyle(el).getPropertyValue(name).trim();
}

const ROLE_GROUPS: Array<{ group: string; roles: Array<[string, string]> }> = [
  {
    group: "Primary",
    roles: [
      ["primary", "اللون الأساسي للتفاعل"],
      ["on-primary", "نص/أيقونة على الأساسي"],
      ["primary-container", "خلفية فاتحة للأساسي"],
      ["on-primary-container", "نص على الحاوية الأساسية"],
    ],
  },
  {
    group: "Secondary",
    roles: [
      ["secondary", "لون ثانوي"],
      ["on-secondary", "نص على الثانوي"],
      ["secondary-container", "حاوية ثانوية"],
      ["on-secondary-container", "نص على الحاوية الثانوية"],
    ],
  },
  {
    group: "Tertiary",
    roles: [
      ["tertiary", "لون مميز"],
      ["tertiary-container", "حاوية مميزة"],
    ],
  },
  {
    group: "Error",
    roles: [
      ["error", "الخطأ"],
      ["on-error", "نص على الخطأ"],
      ["error-container", "حاوية الخطأ"],
    ],
  },
  {
    group: "Surface",
    roles: [
      ["surface", "خلفية السطح"],
      ["on-surface", "نص على السطح"],
      ["surface-variant", "سطح متغير"],
      ["on-surface-variant", "نص على السطح المتغير"],
      ["surface-container-lowest", "أدنى حاوية"],
      ["surface-container-low", "حاوية منخفضة"],
      ["surface-container", "حاوية"],
      ["surface-container-high", "حاوية مرتفعة"],
      ["surface-container-highest", "أعلى حاوية"],
    ],
  },
  {
    group: "Outline & inverse",
    roles: [
      ["outline", "الحدود"],
      ["outline-variant", "حدود خفيفة"],
      ["inverse-surface", "سطح معكوس"],
      ["inverse-on-surface", "نص على السطح المعكوس"],
      ["inverse-primary", "أساسي معكوس"],
    ],
  },
];

const TYPE_ROLES = [
  ["display-large", "display-large"],
  ["display-medium", "display-medium"],
  ["display-small", "display-small"],
  ["headline-large", "headline-large"],
  ["headline-medium", "headline-medium"],
  ["headline-small", "headline-small"],
  ["title-large", "title-large"],
  ["title-medium", "title-medium"],
  ["title-small", "title-small"],
  ["body-large", "body-large"],
  ["body-medium", "body-medium"],
  ["body-small", "body-small"],
  ["label-large", "label-large"],
  ["label-medium", "label-medium"],
  ["label-small", "label-small"],
] as const;

const SPACING = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 16] as const;
const RADII = ["none", "xs", "sm", "md", "lg", "xl", "full"] as const;
const ELEV = ["level0", "level1", "level2", "level3", "level4", "level5"] as const;
const MOTION = ["instant", "fast", "standard", "entrance", "hero"] as const;

function Colors() {
  return (
    <>
      <Title order={2} className="doc-h2">
        اللوحات (Palettes)
      </Title>
      <div className="doc-swatches">
        {[
          { name: "Primary", values: SYS_BRAND },
          { name: "Neutral", values: SYS_INK },
        ].map((p) => (
          <div className="doc-swatch-row" key={p.name}>
            <Text fw={600} className="doc-swatch-label">
              {p.name}
            </Text>
            <div className="doc-swatch-strip">
              {p.values.map((c, i) => (
                <div className="doc-swatch" key={`${c}-${i}`} style={{ background: c }} title={c}>
                  <span>{c}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Title order={2} className="doc-h2" mt="xl">
        أدوار الألوان (Roles) — فاتح/داكن
      </Title>
      {ROLE_GROUPS.map((g) => (
        <div className="doc-role-group" key={g.group}>
          <Text fw={700} mb={6}>
            {g.group}
          </Text>
          <div className="doc-role-grid">
            {g.roles.map(([role, intent]) => {
              const value = readVar(`--sys-color-${role}`);
              return (
                <div className="doc-role" key={role}>
                  <span className="doc-role-chip" style={{ background: value }} />
                  <div>
                    <code>--sys-color-{role}</code>
                    <Text fz="xs" c="dimmed">
                      {intent} · {value}
                    </Text>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </>
  );
}

function Typography() {
  return (
    <>
      <Title order={2} className="doc-h2">
        سلم الطباعة (Type scale)
      </Title>
      <div className="doc-type-list">
        {TYPE_ROLES.map(([role]) => {
          const size = readVar(`--sys-typescale-${role}-font-size`);
          const lh = readVar(`--sys-typescale-${role}-line-height`);
          const fw = readVar(`--sys-typescale-${role}-font-weight`);
          return (
            <div className="doc-type-row" key={role}>
              <div className="doc-type-sample" style={{ fontSize: size, lineHeight: lh, fontWeight: Number(fw) }}>
                مبادرة تصنع الأثر
              </div>
              <div className="doc-type-meta">
                <code>{role}</code>
                <Text fz="xs" c="dimmed">
                  {size} / {lh} · {fw}
                </Text>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Spacing() {
  return (
    <>
      <Title order={2} className="doc-h2">
        المسافات (Spacing)
      </Title>
      <div className="doc-scale-list">
        {SPACING.map((s) => {
          const v = readVar(`--sys-space-${s}`);
          return (
            <div className="doc-scale-row" key={s}>
              <code>--sys-space-{s}</code>
              <div className="doc-scale-bar" style={{ width: v }} />
              <Text fz="xs" c="dimmed">
                {v}
              </Text>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Shape() {
  return (
    <>
      <Title order={2} className="doc-h2">
        الأشكال (Radius)
      </Title>
      <div className="doc-shape-grid">
        {RADII.map((r) => {
          const v = readVar(`--sys-radius-${r}`);
          return (
            <div className="doc-shape" key={r}>
              <div className="doc-shape-box" style={{ borderRadius: v }} />
              <code>{r}</code>
              <Text fz="xs" c="dimmed">
                {v}
              </Text>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Elevation() {
  return (
    <>
      <Title order={2} className="doc-h2">
        الظلال (Elevation)
      </Title>
      <div className="doc-elev-grid">
        {ELEV.map((e) => {
          const v = readVar(`--sys-elevation-${e}`);
          return (
            <div className="doc-elev" key={e}>
              <div className="doc-elev-box" style={{ boxShadow: v }} />
              <code>{e}</code>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Motion() {
  return (
    <>
      <Title order={2} className="doc-h2">
        الحركة (Motion)
      </Title>
      <div className="doc-scale-list">
        {MOTION.map((m) => {
          const v = readVar(`--sys-motion-${m}`);
          return (
            <div className="doc-scale-row" key={m}>
              <code>--sys-motion-{m}</code>
              <div className="doc-motion-track">
                <div className="doc-motion-demo" style={{ animationDuration: v }} />
              </div>
              <Text fz="xs" c="dimmed">
                {v}
              </Text>
            </div>
          );
        })}
      </div>
      <Text c="dimmed" fz="sm" mt="md">
        كل الحركات تحترم <code>prefers-reduced-motion</code>.
      </Text>
    </>
  );
}

const META: Record<string, { title: string; purpose: string; render: () => JSX.Element }> = {
  colors: { title: "الألوان", purpose: "اللوحات وأدوار الألوان (M3) مع النوايا والقيم.", render: Colors },
  typography: { title: "الطباعة", purpose: "سلم الطباعة الـ15 بخط Cairo.", render: Typography },
  spacing: { title: "المسافات", purpose: "سلم المسافات 4→64.", render: Spacing },
  shape: { title: "الأشكال", purpose: "مقياس الزوايا none→full.", render: Shape },
  elevation: { title: "الظلال", purpose: "مستويات الظل 0–5.", render: Elevation },
  motion: { title: "الحركة", purpose: "المدد والمنحنيات.", render: Motion },
};

export function FoundationsPage({ kind }: { kind: string }) {
  const meta = META[kind] ?? META.colors;
  const Body = meta.render;
  // re-render on mode change so CSS var reads refresh
  const { mode } = useMode();
  const [, setTick] = useState(0);
  useEffect(() => setTick((t) => t + 1), [mode]);
  return (
    <>
      <PageHeader title={meta.title} purpose={meta.purpose} category="Foundations" />
      <Body />
    </>
  );
}