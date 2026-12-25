import React, { useState } from "react";
import { Hero } from "@sys/react";
import { Card, CardHeader, CardContent } from "@sys/react";
import { Button } from "@sys/react";
import { Table } from "@sys/react";
import { Chip, ChipGroup, Badge } from "@sys/react";
import type { StatItem, NewsItem, LeaderboardItem } from "@sys/react";
import {
  ArrowLeft, Handshake, Newspaper, Trophy, Users, GraduationCap,
} from "lucide-react";
import { youthStats, youthNews, youthPartners, youthLeaderboard, youthValues, YOUTH_HERO_IMG, rankOrdinal } from "../../data/data";
import { VolunteerForm } from "../../components/VolunteerForm";

type YouthTab = "news" | "partners" | "board";

interface YouthPageProps {
  onToast: (msg: string, kind: "ok" | "err") => void;
}

export const YouthPage = ({ onToast }: YouthPageProps) => {
  const [youthTab, setYouthTab] = useState<YouthTab>("news");

  const tabs = [
    { id: "news" as YouthTab, label: "أخبار", icon: <Newspaper size={13} /> },
    { id: "partners" as YouthTab, label: "شركاء", icon: <Handshake size={13} /> },
    { id: "board" as YouthTab, label: "المتصدرون", icon: <Trophy size={13} /> },
  ];

  return (
    <>
      <Hero
        title="شباب يدعم الشباب — {accent}SYS Youth"
        subtitle="مبادرة شبابية مصرية لصناعة الأثر."
        primaryCta={{ label: "انضم كمتطوع", icon: <ArrowLeft />, onClick: () => onToast("نموذج التطوع — تجريبي", "ok") }}
        secondaryCta={{ label: "اطلب شراكة", icon: <Handshake />, onClick: () => onToast("طلب شراكة — تجريبي", "ok") }}
        stats={youthStats}
        image={YOUTH_HERO_IMG}
        imageAlt="شباب SYS يصنعون الأثر"
      />

      <section className="sys-section">
        <div className="sys-wrap">
          <h2 className="sys-h2" style={{ marginBottom: "var(--space-4)" }}>قيمنا</h2>
          <div className="sys-grid sys-grid-3 sys-reveal-group" style={{ marginBottom: "var(--space-8)" }}>
            {youthValues.map((v, i) => (
              <Card key={v.title} className="sys-lift sys-reveal" style={{ "--stagger-i": i } as React.CSSProperties}>
                <CardHeader icon={v.icon} title={v.title} />
                <CardContent>
                  <p>{v.body}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <ChipGroup ariaLabel="تبويبات الشباب">
            {tabs.map((tab) => (
              <Chip
                key={tab.id}
                variant="default"
                icon={tab.icon}
                selected={youthTab === tab.id}
                onClick={() => setYouthTab(tab.id)}
              >
                {tab.label}
              </Chip>
            ))}
          </ChipGroup>

          {youthTab === "news" && (
            <div className="sys-table-wrap sys-reveal-group" style={{ marginTop: 18 }}>
              <Table
                columns={[
                  { key: "title", header: "العنوان", sortable: true, render: (row: NewsItem) => <strong>{row.title}</strong> },
                  { key: "date", header: "التاريخ", sortable: true },
                  { key: "status", header: "الحالة", render: (row: NewsItem) => (
                    <Badge variant={row.status === "Draft" ? "warn" : "ok"} size="sm">{row.status}</Badge>
                  ) },
                ]}
                data={youthNews}
                keyExtractor={(row) => row.id}
                caption="أخبار مركز الشباب"
                variant="zebra"
                className="sys-reveal"
              />
            </div>
          )}

          {youthTab === "partners" && (
            <div className="sys-grid sys-grid-4 sys-reveal-group" style={{ marginTop: 18 }}>
              {youthPartners.map((p, i) => (
                <Card key={p} className="sys-lift sys-center sys-reveal" style={{ "--stagger-i": i } as React.CSSProperties}>
                  <CardHeader icon={<Handshake />} title={p} />
                </Card>
              ))}
            </div>
          )}

          {youthTab === "board" && (
            <div className="sys-table-wrap sys-reveal-group" style={{ marginTop: 18 }}>
              <Table
                columns={[
                  { key: "rank", header: "الترتيب", sortable: true, render: (row: LeaderboardItem) => rankOrdinal(row.rank) },
                  { key: "name", header: "الاسم", sortable: true, render: (row) => <strong>{row.name}</strong> },
                  { key: "points", header: "النقاط", numeric: true, sortable: true },
                  { key: "badge", header: "المستوى", render: (row) => row.badge ? <Badge variant="primary" size="sm">{row.badge}</Badge> : null },
                ]}
                data={youthLeaderboard}
                keyExtractor={(row) => String(row.rank)}
                caption="متـصدرو المركز ونقاطهم"
                variant="zebra"
                className="sys-reveal"
              />
            </div>
          )}

          <div className="sys-block">
            <h2 className="sys-block-title">التطوع</h2>
            <VolunteerForm />
          </div>
        </div>
      </section>
    </>
  );
};