import React from "react";
import { Group, Text } from "@mantine/core";
import { DataTable, AreaChart, StatCard, Card, CardHeader, CardContent } from "@sys/react";

interface Row {
  id: string;
  name: string;
  track: string;
  points: number;
  status: "مقبول" | "قيد المراجعة" | "مرفوض";
}

const DATA: Row[] = [
  { id: "1", name: "أحمد علي", track: "تقنية", points: 920, status: "مقبول" },
  { id: "2", name: "سارة محمد", track: "فنون", points: 870, status: "قيد المراجعة" },
  { id: "3", name: "محمود حسن", track: "تقنية", points: 810, status: "مقبول" },
  { id: "4", name: "نور خالد", track: "كتابة", points: 760, status: "مرفوض" },
  { id: "5", name: "يوسف عمر", track: "فنون", points: 700, status: "قيد المراجعة" },
  { id: "6", name: "مريم أحمد", track: "تقنية", points: 690, status: "مقبول" },
  { id: "7", name: "خالد إبراهيم", track: "كتابة", points: 640, status: "مقبول" },
  { id: "8", name: "هبة جمال", track: "فنون", points: 610, status: "قيد المراجعة" },
  { id: "9", name: "عمر شريف", track: "تقنية", points: 590, status: "مقبول" },
  { id: "10", name: "دينا رامي", track: "كتابة", points: 550, status: "مرفوض" },
  { id: "11", name: "كريم فتحي", track: "فنون", points: 520, status: "مقبول" },
  { id: "12", name: "إسراء نبيل", track: "تقنية", points: 480, status: "قيد المراجعة" },
];

const SERIES = [
  { date: "سبتمبر", participants: 120, accepted: 80 },
  { date: "أكتوبر", participants: 200, accepted: 140 },
  { date: "نوفمبر", participants: 300, accepted: 210 },
  { date: "ديسمبر", participants: 450, accepted: 320 },
];

export const DashboardPage = () => {
  const [selected, setSelected] = React.useState<Set<string>>(new Set());

  return (
    <main>
      <div className="sys-section">
        <div className="sys-container">
          <h2 className="sys-h2">لوحة التحكم · Dashboard</h2>

          <div className="sys-grid sys-grid-3" style={{ marginTop: 16 }}>
            <StatCard value="1,240" label="إجمالي المشاركين" index={0} />
            <StatCard value="320" label="مقبول" trend={{ value: "+12%", positive: true }} index={1} />
            <StatCard value="4" label="مسابقات نشطة" index={2} />
          </div>

          <div className="sys-grid sys-grid-2" style={{ marginTop: 24 }}>
            <Card>
              <CardHeader title="المشاركون عبر الوقت" />
              <CardContent>
                <AreaChart
                  h={280}
                  data={SERIES}
                  dataKey="date"
                  series={[
                    { name: "participants", color: "brand.6", label: "مشاركون" },
                    { name: "accepted", color: "brand.3", label: "مقبول" },
                  ]}
                  curveType="linear"
                  withLegend
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader title="أحدث المشاركات" />
              <CardContent>
                <DataTable
                  columns={[
                    { key: "name", header: "الاسم", sortable: true },
                    { key: "track", header: "المسار", sortable: true },
                    { key: "points", header: "النقاط", sortable: true, numeric: true },
                    {
                      key: "status",
                      header: "الحالة",
                      render: (row) => (
                        <Text
                          c={
                            row.status === "مقبول" ? "brand" : row.status === "مرفوض" ? "red" : "yellow.7"
                          }
                        >
                          {row.status}
                        </Text>
                      ),
                    },
                  ]}
                  data={DATA}
                  keyExtractor={(r) => r.id}
                  selectedKeys={selected}
                  onSelectionChange={setSelected}
                  pageSize={5}
                />
                <Group mt="sm">
                  <Text fz="sm" c="dimmed">
                    محدد: {selected.size}
                  </Text>
                </Group>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
};