import React from "react";
import { Link } from "react-router-dom";
import { Group, Text, Title } from "@mantine/core";
import { Badge, Card, CardContent, Hero, Icon } from "@sys/react";
import { categories, registry } from "../registry";

export function OverviewPage() {
  return (
    <div className="doc-overview">
      <Hero
        title="مكوّنات React جاهزة للعربية"
        subtitle="مبنية على Mantine. توكنات ألوان ومسافات وخط Cairo. كل عنصر موثّق مع مثال وكود."
        primaryCta={{ label: "تصفّح العناصر", onClick: () => document.getElementById("doc-components")?.scrollIntoView({ behavior: "smooth" }) }}
        stats={[
          { value: `${registry.reduce((n, p) => n + p.items.length, 0)}`, label: "عنصر" },
          { value: `${registry.length}`, label: "صفحة توثيق" },
        ]}
      />

      <section className="doc-section" id="doc-components">
        <Title order={2} className="doc-h2">
          العناصر حسب الفئة
        </Title>
        <div className="doc-cats">
          {categories.map((c) => {
            const pages = registry.filter((p) => p.category === c);
            return (
              <div className="doc-cat" key={c}>
                <Text fw={700} mb={4}>
                  {c}
                </Text>
                <Group gap={6}>
                  {pages.map((p) => (
                    <Link key={p.id} to={`/components/${p.id}`} className="doc-cat-link">
                      {p.title}
                    </Link>
                  ))}
                </Group>
              </div>
            );
          })}
        </div>
      </section>

      <section className="doc-section">
        <Title order={2} className="doc-h2">
          المبادئ
        </Title>
        <div className="doc-cats">
          {[
            { icon: <Icon name="layers" />, title: "توكنات أولًا", body: "كل الألوان والمسافات من توكنات M3 — لا قيم سحرية." },
            { icon: <Icon name="globe" />, title: "RTL أصلي", body: "خصائص منطقية واتجاه rtl افتراضيًا." },
            { icon: <Icon name="users" />, title: "وصولية AA", body: "تركيز مرئي، تسميات، وتباين كافٍ." },
          ].map((p) => (
            <Card key={p.title} lift>
              <CardContent>
                <Group gap="sm" mb={6}>
                  <span className="sys-icon-bubble">{p.icon}</span>
                  <Text fw={700}>{p.title}</Text>
                </Group>
                <Text c="dimmed">{p.body}</Text>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="doc-section">
        <Title order={2} className="doc-h2">
          دليل الحالات
        </Title>
        <Group gap="xs">
          <Badge variant="primary">مستقر</Badge>
          <Badge variant="warn">تجريبي</Badge>
          <Badge variant="default">أداة</Badge>
        </Group>
        <Text c="dimmed" mt="sm">
          ابدأ من{" "}
          <Link to="/foundations/colors" className="doc-hero-link">الأسس</Link> أو{" "}
          <Link to="/tokens" className="doc-hero-link">التوكنات</Link> أو{" "}
          <Link to="/patterns" className="doc-hero-link">الأنماط</Link>.
        </Text>
      </section>
    </div>
  );
}