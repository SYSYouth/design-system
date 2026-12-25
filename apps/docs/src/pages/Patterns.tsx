import React from "react";
import { Group, Text, Title } from "@mantine/core";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  DataTable,
  EmptyState,
  ErrorState,
  Input,
  Notice,
  Select,
  StatCard,
  Textarea,
  Checkbox,
  useForm,
  toast,
  EGYPT_GOVERNORATES,
  VALIDATION_RULES,
  isValidArabicName,
  isValidEnglishName,
  isValidEmail,
  isValidPhone,
} from "@sys/react";
import { PageHeader } from "../components/docs";

const rows = [
  { id: "1", name: "أحمد علي", track: "تقنية", points: 920 },
  { id: "2", name: "سارة محمد", track: "فنون", points: 870 },
  { id: "3", name: "محمود حسن", track: "تقنية", points: 810 },
];

interface FormValues {
  arName: string;
  enName: string;
  email: string;
  phone: string;
  governorate: string;
  notes: string;
  agree: boolean;
}

export function PatternsPage() {
  const form = useForm<FormValues>({
    initialValues: {
      arName: "",
      enName: "",
      email: "",
      phone: "",
      governorate: "",
      notes: "",
      agree: false,
    },
    validate: {
      arName: (v) => (isValidArabicName(v) ? null : "اسم عربي غير صالح — حروف عربية فقط، 3 فأكثر"),
      enName: (v) => (isValidEnglishName(v) ? null : "اسم إنجليزي غير صالح — حروف إنجليزية فقط"),
      email: (v) => (isValidEmail(v) ? null : "بريد إلكتروني غير صالح"),
      phone: (v) => (isValidPhone(v) ? null : "رقم الهاتف غير صالح — أدخل 11 رقم يبدأ بـ 010/011/012/015"),
      governorate: (v) => (v ? null : "اختر المحافظة"),
      agree: (v) => (v ? null : "يجب الموافقة على الشروط"),
    },
  });

  const onSubmit = (values: FormValues) => {
    toast.success({ title: "تم الإرسال", message: `شكراً ${values.arName}!` });
    form.reset();
  };

  return (
    <>
      <PageHeader
        title="الأنماط"
        purpose="تجميعات جاهزة تحل مشاكل متكررة: نماذج، لوحات، جداول، وحالات فراغ/خطأ."
        category="Patterns"
      />

      <section className="doc-section">
        <Title order={2} className="doc-h2">
          القوانين · Rules
        </Title>
        <Card>
          <CardContent>
            <div className="doc-props">
              <table>
                <thead>
                  <tr>
                    <th>الحقل</th>
                    <th>القاعدة</th>
                    <th>مثال</th>
                  </tr>
                </thead>
                <tbody>
                  {VALIDATION_RULES.map((r) => (
                    <tr key={r.field}>
                      <td>
                        <b>{r.field}</b>
                      </td>
                      <td dir="auto">{r.rule}</td>
                      <td>
                        <code dir="ltr">{r.example}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Text c="dimmed" fz="sm" mt="sm">
              الأرقام والبريد والهاتف تُعرض LTR، والاسم العربي RTL. الأيقونة داخل الحقل على اليسار
              بجوار النص.
            </Text>
          </CardContent>
        </Card>
      </section>

      <section className="doc-section">
        <Title order={2} className="doc-h2">
          نموذج تطوّع
        </Title>
        <Card>
          <CardContent>
            <form onSubmit={form.onSubmit(onSubmit)} noValidate>
              <div className="doc-form-grid">
                <div dir="rtl">
                  <Input
                    label="الاسم بالعربي"
                    required
                    dir="rtl"
                    placeholder="مثال: أحمد علي"
                    {...form.getInputProps("arName")}
                  />
                </div>
                <div dir="ltr">
                  <Input
                    label="Name in English"
                    dir="ltr"
                    placeholder="e.g. Ahmed Ali"
                    {...form.getInputProps("enName")}
                  />
                </div>
                <div dir="rtl">
                  <Input
                    label="رقم الهاتف"
                    type="tel"
                    required
                    dir="ltr"
                    labelDir="rtl"
                    placeholder="010 1234 5678"
                    {...form.getInputProps("phone")}
                  />
                </div>
                <div dir="rtl">
                  <Input
                    label="البريد الإلكتروني"
                    type="email"
                    required
                    dir="ltr"
                    labelDir="rtl"
                    {...form.getInputProps("email")}
                  />
                </div>
                <div style={{ gridColumn: "1 / -1" }} dir="rtl">
                  <Select
                    label="المحافظة"
                    required
                    placeholder="اختر المحافظة"
                    options={EGYPT_GOVERNORATES.map((g) => ({ value: g.value, label: g.label }))}
                    value={form.values.governorate}
                    error={form.errors.governorate as string | undefined}
                    onChange={(v) => form.setFieldValue("governorate", v)}
                  />
                </div>
                <div style={{ gridColumn: "1 / -1" }} dir="rtl">
                  <Textarea label="ملاحظات" rows={3} {...form.getInputProps("notes")} />
                </div>
                <div style={{ gridColumn: "1 / -1" }} dir="rtl">
                  <Checkbox label="أوافق على الشروط" {...form.getInputProps("agree", { type: "checkbox" })} />
                  {form.errors.agree && (
                    <Text fz="sm" c="red" role="alert">
                      {form.errors.agree}
                    </Text>
                  )}
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <Group>
                    <Button type="submit" variant="primary">
                      إرسال
                    </Button>
                    <Button type="button" variant="ghost" onClick={() => form.reset()}>
                      إعادة تعيين
                    </Button>
                  </Group>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </section>

      <section className="doc-section">
        <Title order={2} className="doc-h2">
          أمثلة صحيحة / خاطئة
        </Title>
        <div className="doc-cats">
          <Card>
            <CardHeader title="صحيحة" />
            <CardContent>
              <Text fz="sm" style={{ lineHeight: 2 }}>
                الاسم العربي: <code dir="rtl">أحمد علي</code>
                <br />
                English name: <code dir="ltr">Ahmed Ali</code>
                <br />
                البريد: <code dir="ltr">ahmed@example.com</code>
                <br />
                الهاتف: <code dir="ltr">01012345678</code> · <code dir="ltr">+20 10 1234 5678</code>
              </Text>
            </CardContent>
          </Card>
          <Card>
            <CardHeader title="خاطئة" />
            <CardContent>
              <Text fz="sm" style={{ lineHeight: 2 }}>
                الاسم العربي: <code dir="ltr">Ahmed</code> (إنجليزي)
                <br />
                البريد: <code dir="ltr">ahmed@</code>
                <br />
                الهاتف: <code dir="ltr">02012345678</code> (بداية غير مسموحة)
              </Text>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="doc-section">
        <Title order={2} className="doc-h2">
          لوحة إحصائيات
        </Title>
        <div className="doc-cats">
          <StatCard value="1,240" label="مشارك" />
          <StatCard value="320" label="مقبول" trend={{ value: "+12%", positive: true }} />
          <StatCard value="4" label="مسابقات" />
        </div>
      </section>

      <section className="doc-section">
        <Title order={2} className="doc-h2">
          جدول بيانات
        </Title>
        <Card>
          <CardHeader title="المشاركون" action={<Button size="sm">تصدير</Button>} />
          <CardContent>
            <DataTable
              columns={[
                { key: "name", header: "الاسم", sortable: true },
                { key: "track", header: "المسار", sortable: true },
                { key: "points", header: "النقاط", sortable: true, numeric: true },
              ]}
              data={rows}
              keyExtractor={(r) => r.id}
              pageSize={5}
            />
          </CardContent>
        </Card>
      </section>

      <section className="doc-section">
        <Title order={2} className="doc-h2">
          حالات الفراغ والخطأ
        </Title>
        <div className="doc-cats">
          <Card>
            <EmptyState title="لا توجد بيانات" body="أضف أول عنصر للبدء." action={<Button size="sm">إضافة</Button>} />
          </Card>
          <Card>
            <ErrorState title="تعذر التحميل" body="تحقق من الاتصال." onRetry={() => {}} />
          </Card>
        </div>
      </section>

      <section className="doc-section">
        <Notice variant="info" title="ملاحظة">
          الأنماط أمثلة تطبيقية — استخدم المكونات المفردة لبناء ما يناسب منتجك.
        </Notice>
      </section>
    </>
  );
}