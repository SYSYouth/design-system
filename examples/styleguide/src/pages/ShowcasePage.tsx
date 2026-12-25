import React from "react";
import {
  Checkbox, Radio, RadioGroup, Switch, Tabs, Menu, Pagination,
  Skeleton, Progress, EmptyState, ErrorState, Tooltip, Drawer,
  Divider, Avatar, Search, Button, Card, CardHeader, CardContent, Container, Section,
  Input, FormRow, Chip,
} from "@sys/react";

const ShowcasePage = () => {
  const [checked, setChecked] = React.useState(true);
  const [radio, setRadio] = React.useState("a");
  const [on, setOn] = React.useState(false);
  const [tab, setTab] = React.useState("one");
  const [page, setPage] = React.useState(1);
  const [drawer, setDrawer] = React.useState(false);
  const [query, setQuery] = React.useState("");

  return (
    <main>
      <Section>
        <Container>
          <h2 className="sys-h2">المكونات · v2</h2>
          <div className="sys-grid sys-grid-4" style={{ marginTop: 16 }}>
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
                  <Menu trigger="القائمة" items={[{ id: "1", label: "مهمة" }, { id: "2", label: "أخرى" }]} />
                </div>
                <div style={{ marginTop: 16 }}>
                  <Pagination page={page} pageCount={4} onChange={setPage} />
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
                  <Skeleton width={80} height={16} />
                  <Tooltip content="تلميح"><Button variant="outline" size="sm">إعادة المحاولة</Button></Tooltip>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader title="Primitives" />
              <CardContent>
                <div className="sys-stack">
                  <Avatar name="أحمد علي" />
                  <Divider />
                  <Search value={query} onChange={(e) => setQuery(e.target.value)} />
                  <Button variant="outline" size="sm" onClick={() => setDrawer(true)}>فتح اللوحة</Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div style={{ marginTop: 24 }}>
            <Card>
              <CardHeader title="Forms · اتجاه وأيقونات" />
              <CardContent>
                <div className="sys-form-grid">
                  <Input label="الاسم الكامل" placeholder="اكتب اسمك" />
                  <Input label="Full Name in English" dir="ltr" placeholder="John Doe" />
                  <Input label="البريد الإلكتروني" type="email" />
                  <Input label="رقم الهاتف" type="tel" />
                  <Input label="الموقع" type="url" />
                  <Input label="رقم" type="number" placeholder="27" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div style={{ marginTop: 24 }}>
            <Card>
              <CardHeader title="Motion · حركة وانتقالات" />
              <CardContent>
                <div className="sys-stack">
                  <div className="sys-stagger" style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
                    {["واحد", "اثنان", "ثلاثة"].map((t, i) => (
                      <Chip key={t} style={{ "--stagger-i": i } as React.CSSProperties}>{t}</Chip>
                    ))}
                  </div>
                  <Button loading>جارٍ الحفظ</Button>
                  <Progress indeterminate label="قيد التحميل" />
                  <Skeleton width="100%" height={14} />
                </div>
              </CardContent>
            </Card>
          </div>

          <div style={{ marginTop: 24 }}>
            <EmptyState title="لا توجد بيانات" body="أضف عناصر لعرضها هنا." action={<Button size="sm">إضافة</Button>} />
          </div>
          <div style={{ marginTop: 16 }}>
            <ErrorState onRetry={() => setQuery("")} />
          </div>
        </Container>
      </Section>
      <Drawer open={drawer} onClose={() => setDrawer(false)} title="لوحة جانبية">
        <p>محتوى اللوحة — التركيز محصور، وEscape/الخلفية يغلقان.</p>
      </Drawer>
    </main>
  );
};

export default ShowcasePage;