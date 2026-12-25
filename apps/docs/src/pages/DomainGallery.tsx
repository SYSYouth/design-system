import React, { useState } from "react";
import { PageHeader } from "../components/docs";
import { Alert, Result, Breadcrumb, Steps, Upload, Combobox, CommitteeCard, EventCard, MemberProfile, TaskBoard, PointsLedger, CourseCard, MediaLibrary, NotificationBell, Grid, Card, CardContent, CardHeader, type Task, type PointsEntry } from "@sys/react";

const TASKS: Task[] = [
  { id: "t1", title: "تصميم البوستر", assignee: "أحمد", priority: "high", points: 10, status: "todo" },
  { id: "t2", title: "كتابة المحتوى", assignee: "سارة", priority: "med", points: 5, status: "doing" },
  { id: "t3", title: "نشر الإعلان", assignee: "محمود", priority: "low", points: 3, status: "done" },
];
const POINTS: PointsEntry[] = [
  { id: "p1", member: "أحمد", points: 10, reason: "تصميم بوستر", date: "2026-12-01" },
  { id: "p2", member: "سارة", points: 5, reason: "كتابة محتوى", date: "2026-12-02" },
];

function Section({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <Card variant="default" padding="md">
      <CardHeader title={title} subtitle={subtitle} />
      <CardContent>{children}</CardContent>
    </Card>
  );
}

export function DomainGallery() {
  const [tasks, setTasks] = useState<Task[]>(TASKS);
  const [combo, setCombo] = useState("");
  return (
    <>
      <PageHeader title="مكونات SYS" purpose="المكونات الجديدة: primitives + domain (لجان/فعاليات/أعضاء/مهام/نقاط/كورسات/ميديا/إشعارات)." category="Patterns" />
      <Breadcrumb items={[{ label: "الرئيسية", to: "/" }, { label: "مكونات SYS" }]} />
      <Grid columns={3} gap="md" style={{ marginTop: "var(--space-4)" }}>
        <Alert type="info" title="معلومة">هذا عرض حي للمكونات الجديدة.</Alert>
        <Section title="خطوات" subtitle="Steps">
          <Steps steps={[{ title: "بيانات" }, { title: "مراجعة" }, { title: "إرسال" }]} current={1} />
        </Section>
        <Section title="اختيار" subtitle="Combobox + Upload">
          <Combobox options={[{ value: "tech", label: "تقنية" }, { value: "media", label: "إعلام" }, { value: "hr", label: "موارد بشرية" }]} value={combo} onChange={setCombo} placeholder="اختر لجنة" />
          <div style={{ marginTop: 12 }}>
            <Upload onFiles={(f) => console.log(f)} hint="صور أو PDF حتى 5MB" maxSizeMB={5} />
          </div>
        </Section>
        <Grid columns={3} gap="md">
          <CommitteeCard id="c1" name="لجنة التقنية" description="مسؤولة عن الموقع والأنظمة." duties={["تطوير الموقع", "دعم فني"]} membersCount={8} />
          <EventCard id="e1" title="ورشة تعريفية" date="2026-12-10" location="القاهرة" status="upcoming" description="لقاء تعريفي بالمبادرة." />
          <CourseCard id="k1" title="أساسيات التصميم" instructor="سارة" date="2026-12-15" duration="3 ساعات" description="مقدمة في التصميم." />
        </Grid>
        <Section title="عضو" subtitle="MemberProfile">
          <MemberProfile id="u1" name="أحمد علي" role="قائد لجنة التقنية" committee="التقنية" bio="مهتم ببناء المنتجات." email="ahmed@example.com" phone="01000000000" points={120} />
        </Section>
        <Section title="مهام" subtitle="TaskBoard">
          <TaskBoard tasks={tasks} onChange={setTasks} />
        </Section>
        <Section title="نقاط" subtitle="PointsLedger">
          <PointsLedger entries={POINTS} />
        </Section>
        <Section title="ميديا" subtitle="MediaLibrary">
          <MediaLibrary items={[{ id: "m1", name: "poster.png", url: "https://via.placeholder.com/120", type: "image" }]} />
        </Section>
        <Section title="إشعارات" subtitle="NotificationBell">
          <NotificationBell notifications={[{ id: "n1", title: "مهمة جديدة", body: "تم إسناد مهمة لك", read: false }, { id: "n2", title: "تم قبول طلبك", read: true }]} />
          <Grid columns={2} gap="sm" style={{ marginTop: "var(--space-3)" }}>
            <Result status="success" title="تم الحفظ" subTitle="تم حفظ التغييرات بنجاح" />
          </Grid>
        </Section>
      </Grid>
    </>
  );
}