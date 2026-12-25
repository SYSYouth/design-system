import React from "react";
import {
  Button, Card, CardHeader, CardContent, Checkbox, Radio, RadioGroup, Switch,
  Tabs, Menu, Pagination, Skeleton, Progress, Tooltip, Drawer, Modal,
  Avatar, Divider, Search, Input, Textarea, Select, EGYPT_GOVERNORATES, Chip, Notice,
} from "@sys/react";

const Shell = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <main>
    <div className="sys-section">
      <div className="sys-container">
        <h2 className="sys-h2">{title}</h2>
        {children}
      </div>
    </div>
  </main>
);

export const ComponentsPage = () => {
  const [checked, setChecked] = React.useState(true);
  const [radio, setRadio] = React.useState("a");
  const [on, setOn] = React.useState(false);
  const [tab, setTab] = React.useState("one");
  const [page, setPage] = React.useState(1);
  const [drawer, setDrawer] = React.useState(false);
  const [modal, setModal] = React.useState(false);
  const [query, setQuery] = React.useState("");

  return (
    <Shell title="العناصر · Components">
      <div className="sys-grid sys-grid-2" style={{ marginTop: 16 }}>
        <Card>
          <CardHeader title="Selection" />
          <CardContent>
            <div className="sys-stack">
              <Checkbox label="محدد" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
              <Checkbox label="غير محدد" />
              <Checkbox label="غير محدد جزئياً" indeterminate readOnly />
              <Checkbox label="معطّل" disabled />
              <RadioGroup name="demo" value={radio} onChange={setRadio} ariaLabel="اختيار">
                <Radio value="a" label="أ" />
                <Radio value="b" label="ب" />
              </RadioGroup>
              <Switch checked={on} onChange={setOn} label="تفعيل" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Navigation" />
          <CardContent>
            <Tabs
              active={tab}
              onChange={setTab}
              items={[
                { id: "one", label: "واحد", content: "محتوى واحد" },
                { id: "two", label: "اثنان", content: "محتوى اثنان" },
              ]}
            />
            <div style={{ marginTop: 16 }}>
              <Pagination page={page} pageCount={4} onChange={setPage} />
            </div>
            <div style={{ marginTop: 16 }}>
              <Menu trigger="القائمة" items={[{ id: "1", label: "مهمة" }, { id: "2", label: "أخرى" }]} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Feedback" />
          <CardContent>
            <div className="sys-stack">
              <Progress value={60} label="تقدم" />
              <Progress indeterminate label="غير محدد" />
              <Skeleton width="100%" height={16} />
              <Tooltip content="تلميح"><Button variant="outline" size="sm">إعادة المحاولة</Button></Tooltip>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader title="Overlays & Primitives" />
          <CardContent>
            <div className="sys-stack">
              <Avatar name="أحمد علي" />
              <Divider />
              <Search value={query} onChange={(e) => setQuery(e.target.value)} />
              <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
                <Button variant="outline" size="sm" onClick={() => setDrawer(true)}>Drawer</Button>
                <Button variant="outline" size="sm" onClick={() => setModal(true)}>Modal</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div style={{ marginTop: 24 }}>
        <Card>
          <CardHeader title="Button · variants & sizes" />
          <CardContent>
            <div className="sys-stack">
              <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
                <Button variant="primary">Primary</Button>
                <Button variant="primary-blue">Primary Blue</Button>
                <Button variant="dark">Dark</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="outline-light">Outline Light</Button>
              </div>
              <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap", alignItems: "center" }}>
                <Button size="xs">XS</Button>
                <Button size="sm">SM</Button>
                <Button size="md">MD</Button>
                <Button size="lg">LG</Button>
                <Button loading>Loading</Button>
                <Button disabled>Disabled</Button>
              </div>
              <div className="sys-form-grid">
                <Input label="Input · disabled" defaultValue="غير متاح" disabled />
                <Input label="Input · error" defaultValue="خطأ" error="قيمة غير صحيحة" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Drawer open={drawer} onClose={() => setDrawer(false)} title="لوحة جانبية">
        <p>محتوى اللوحة — التركيز محصور، وEscape/الخلفية يغلقان.</p>
      </Drawer>
      <Modal open={modal} onClose={() => setModal(false)} title="نافذة">
        <p>محتوى النافذة — حصر التركيز واستعادته.</p>
      </Modal>
    </Shell>
  );
};

export const FormsPage = () => {
  const [gov, setGov] = React.useState("");
  const [agree, setAgree] = React.useState(false);
  const [pref, setPref] = React.useState("weekly");

  return (
    <Shell title="النماذج والحقول · Forms & Fields">
      <div style={{ marginTop: 16 }}>
        <Card>
          <CardHeader title="الحقول · اتجاه وأيقونات" />
          <CardContent>
            <div className="sys-form-grid">
              <Input label="الاسم الكامل" placeholder="اكتب اسمك" />
              <Input label="Full Name in English" dir="ltr" placeholder="John Doe" />
              <Input label="البريد الإلكتروني" type="email" />
              <Input label="رقم الهاتف" type="tel" />
              <Input label="الموقع" type="url" />
              <Input label="رقم" type="number" placeholder="27" />
              <Input label="حقل · خطأ" defaultValue="قيمة" error="هذا الحقل مطلوب — تأكد من القيمة" />
              <Textarea label="ملاحظات" placeholder="جملة أو اتنين" />
            </div>
            <div style={{ marginTop: 24, maxWidth: 360 }}>
              <Select
                label="المحافظة"
                value={gov}
                onChange={(v) => setGov(v)}
                placeholder="اختر المحافظة"
                options={EGYPT_GOVERNORATES.map((g) => ({ value: g.value, label: g.label }))}
              />
            </div>
          </CardContent>
        </Card>

        <div className="sys-grid sys-grid-2" style={{ marginTop: 24 }}>
          <Card>
            <CardHeader title="CheckboxGroup" />
            <CardContent>
              <div className="sys-radio-group">
                <Checkbox label="ميديا" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
                <Checkbox label="تسويق" />
                <Checkbox label="تقنية" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader title="RadioGroup" />
            <CardContent>
              <RadioGroup name="pref" value={pref} onChange={setPref} ariaLabel="التفضيل">
                <Radio value="weekly" label="أسبوعيًا" />
                <Radio value="sometimes" label="أحيانًا" />
              </RadioGroup>
            </CardContent>
          </Card>
        </div>
      </div>
    </Shell>
  );
};

export const MotionPage = () => (
  <Shell title="الحالات والحركة · States & Motion">
    <div className="sys-grid sys-grid-2" style={{ marginTop: 16 }}>
      <Card>
        <CardHeader title="Loading · Button" />
        <CardContent>
          <div className="sys-stack">
            <Button loading>جارٍ الحفظ</Button>
            <Button disabled>معطّل</Button>
            <p className="sys-help">زر التحميل يحافظ على الأبعاد والSpinner في المنتصف.</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Progress" />
        <CardContent>
          <div className="sys-stack">
            <Progress value={40} label="تقدم" />
            <Progress value={75} label="تقدم" />
            <Progress indeterminate label="غير محدد" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Skeleton · Shimmer" />
        <CardContent>
          <div className="sys-stack">
            <div style={{ display: "flex", gap: "var(--space-3)", alignItems: "center" }}>
              <Skeleton circle width={40} height={40} />
              <div className="sys-stack" style={{ flex: 1 }}>
                <Skeleton width="100%" height={12} />
                <Skeleton width="70%" height={12} />
              </div>
            </div>
            <Skeleton width="100%" height={12} />
            <Skeleton width="85%" height={12} />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader title="Stagger · Entrance" />
        <CardContent>
          <div className="sys-stack">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--space-2)" }} className="sys-stagger">
              {["أ", "ب", "ج", "د", "هـ", "و"].map((t, i) => (
                <Chip key={t} style={{ "--stagger-i": i } as React.CSSProperties}>{t}</Chip>
              ))}
            </div>
            <p className="sys-help">دخول متتابع عبر <code>--stagger-i</code> و<code>--stagger-step</code>.</p>
          </div>
        </CardContent>
      </Card>
    </div>

    <div style={{ marginTop: 16 }}>
      <Notice variant="info" title="prefers-reduced-motion">يوقف النظام الحركة الزخرفية تلقائيًا ويُبقي حالات التحميل واضحة.</Notice>
    </div>
  </Shell>
);