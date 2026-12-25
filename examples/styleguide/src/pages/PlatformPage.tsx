import React, { useId, useRef, useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  Chip,
  ChipGroup,
  Grid,
  Hero,
  Notice,
  Table,
} from "@sys/react";
import { PageShell } from "../components/PageShell";
import { VolunteerForm } from "../components/VolunteerForm";
import {
  committees,
  courses,
  leaderboard,
  partners,
  platformEvents,
  tasks,
  type PlatformEvent,
} from "../data/platformData";

type SectionId = "committees" | "events" | "partners" | "volunteer" | "tasks" | "points" | "courses" | "admin";

const SECTIONS: Array<{ id: SectionId; label: string }> = [
  { id: "committees", label: "اللجان" },
  { id: "events", label: "الفعاليات" },
  { id: "partners", label: "الشركاء" },
  { id: "volunteer", label: "التطوع" },
  { id: "tasks", label: "المهام" },
  { id: "points", label: "النقاط" },
  { id: "courses", label: "الكورسات" },
  { id: "admin", label: "الإدارة" },
];

const Committees = () => (
  <Grid columns={3}>
    {committees.map((c) => (
      <Card key={c.id}>
        <CardHeader title={c.name} subtitle={c.tagline} action={<Badge variant="primary">{c.members.length} أعضاء</Badge>} />
        <CardContent>
          <p>{c.description}</p>
          {c.members.length > 0 && (
            <ul className="sys-tick-list">
              {c.members.map((m) => (
                <li key={m.name}>
                  {m.name} — {m.title}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    ))}
  </Grid>
);

const Events = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [active, setActive] = useState<PlatformEvent | null>(null);
  const open = (e: PlatformEvent) => {
    setActive(e);
    dialogRef.current?.showModal();
  };
  return (
    <>
      <div className="sys-grid sys-grid-2">
        {platformEvents.map((e) => (
          <Card key={e.id}>
            <CardHeader
              title={e.title}
              subtitle={`${e.date} · ${e.location}`}
              action={<Badge variant={e.open ? "ok" : "err"}>{e.open ? "التسجيل مفتوح" : "مغلق"}</Badge>}
            />
            <CardContent>
              <p>{e.summary}</p>
              {e.post && <p className="sys-help">بوست {e.post.provider}: {e.post.caption}</p>}
            </CardContent>
            <CardFooter align="between">
              <Button variant="outline" size="sm" onClick={() => open(e)}>
                التفاصيل
              </Button>
              {e.open && <Button variant="primary" size="sm">سجل الآن</Button>}
            </CardFooter>
          </Card>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        className="sys-dialog"
        aria-labelledby={titleId}
        onClick={(e) => {
          // الضغط على الخلفية يغلق النافذة (داخل dialog-body لا يغلق)
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        {active && (
          <div className="sys-dialog-body">
            <h3 className="sys-h3" id={titleId}>{active.title}</h3>
            <p>{active.summary}</p>
            {active.post && (
              <div className="sys-card sys-card-alt">
                <p className="sys-help">بوست {active.post.provider}</p>
                <p>{active.post.caption}</p>
                <a href={active.post.url} target="_blank" rel="noopener" className="sys-btn sys-btn-outline sys-btn-sm">
                  فتح المنشور
                </a>
              </div>
            )}
            <Button variant="ghost" size="sm" onClick={() => dialogRef.current?.close()}>
              إغلاق
            </Button>
          </div>
        )}
      </dialog>
    </>
  );
};

const Partners = () => (
  <div className="sys-grid sys-grid-3">
    {partners.map((p) => (
      <Card key={p.id} className="sys-center">
        <CardContent>
          <strong style={{ display: "block", fontSize: "var(--text-lg)" }}>{p.name}</strong>
          <Badge variant={p.tier === "official" ? "primary" : "default"}>{p.tier}</Badge>
        </CardContent>
      </Card>
    ))}
  </div>
);

const TASK_COLUMNS: Array<{ id: string; label: string }> = [
  { id: "backlog", label: "قائمة الانتظار" },
  { id: "progress", label: "قيد التنفيذ" },
  { id: "review", label: "قيد المراجعة" },
  { id: "done", label: "مكتمل" },
];

const Tasks = () => (
  <div className="sys-kanban">
    {TASK_COLUMNS.map((col) => {
      const items = tasks.filter((t) => t.status === col.id);
      return (
        <div key={col.id} className="sys-kanban-col">
          <h3 className="sys-kanban-title">
            {col.label} <Badge>{items.length}</Badge>
          </h3>
          {items.map((t) => (
            <Card key={t.id} className="sys-task">
              <CardContent>
                <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                  <strong>{t.title}</strong>
                  <Badge variant="ok">{t.points}</Badge>
                </div>
                <p className="sys-help">{t.assignee}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      );
    })}
  </div>
);

const Points = () => (
  <Table
    columns={[
      { key: "rank", header: "#", numeric: true, sortable: true },
      { key: "name", header: "العضو", sortable: true },
      { key: "points", header: "النقاط", numeric: true, sortable: true },
    ]}
    data={leaderboard}
    keyExtractor={(r) => String(r.rank)}
    caption="ترتيب أعضاء المنصة بالنقاط"
  />
);

const Courses = () => (
  <div className="sys-grid sys-grid-2">
    {courses.map((c) => (
      <Card key={c.id}>
        <div className="sys-video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${c.youtubeId}`}
            title={c.title}
            loading="lazy"
            allowFullScreen
          />
        </div>
        <CardHeader title={c.title} action={<Badge variant="primary">{c.level}</Badge>} />
      </Card>
    ))}
  </div>
);

const Admin = () => (
  <>
    <Notice variant="info" title="لوحة الإدارة">
      إدارة الملفات الشخصية والصلاحيات على كل الأجزاء.
    </Notice>
    <div style={{ marginTop: 16 }}>
      <Table
        columns={[
          { key: "name", header: "العضو", sortable: true },
          { key: "role", header: "الدور", sortable: true },
          { key: "points", header: "النقاط", numeric: true, sortable: true },
        ]}
        caption="أدوار الأعضاء وصلاحياتهم"
        data={[
          { name: "Avirina Ayman", role: "member", points: 400 },
          { name: "Mohammed Saeid", role: "committee-lead", points: 90 },
          { name: "فتحي وائل", role: "admin", points: 400 },
        ]}
        keyExtractor={(r) => r.name}
      />
    </div>
  </>
);

export const PlatformPage = () => {
  const [section, setSection] = useState<SectionId>("committees");
  return (
    <>
      <Hero
        title={"منصة SYS {accent}"}
        accentText="— إدارة المنصة"
        subtitle="اللجان، الفعاليات، الشركاء، التطوع، المهام، النقاط، الكورسات والإدارة."
      />
      <PageShell>
        <div>
          <ChipGroup ariaLabel="أقسام المنصة" className="sys-subnav">
            {SECTIONS.map((s) => (
              <Chip
                key={s.id}
                variant={section === s.id ? "filled" : "outline"}
                selected={section === s.id}
                onClick={() => setSection(s.id)}
              >
                {s.label}
              </Chip>
            ))}
          </ChipGroup>
          <h2 className="sys-block-title">{SECTIONS.find((s) => s.id === section)?.label}</h2>
          {section === "committees" && <Committees />}
          {section === "events" && <Events />}
          {section === "partners" && <Partners />}
          {section === "volunteer" && <VolunteerForm />}
          {section === "tasks" && <Tasks />}
          {section === "points" && <Points />}
          {section === "courses" && <Courses />}
          {section === "admin" && <Admin />}
        </div>
      </PageShell>
    </>
  );
};