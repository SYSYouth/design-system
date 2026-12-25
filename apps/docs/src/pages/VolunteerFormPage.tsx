import React, { useState } from "react";
import { Group, Text } from "@mantine/core";
import { Button } from "@sys/react";
import { VolunteerForm, type VolunteerMode } from "@sys/react";
import { PageHeader } from "../components/docs";

export function VolunteerFormPage() {
  const [mode, setMode] = useState<VolunteerMode>("general");

  return (
    <>
      <PageHeader
        title="نموذج التطوع"
        purpose="استمارة تسجيل متعددة الخطوات: البيانات الأساسية، البيانات الخاصة والمهمة، ثم الجزء الدراسي أو المهني."
        category="Patterns"
      />

      <Group mb="md" gap="xs">
        <Button size="sm" variant={mode === "general" ? "primary" : "outline"} onClick={() => setMode("general")}>
          تسجيل عام
        </Button>
        <Button size="sm" variant={mode === "competition" ? "primary" : "outline"} onClick={() => setMode("competition")}>
          مسابقة
        </Button>
      </Group>

      <Text c="dimmed" fz="sm" mb="md">
        {mode === "competition"
          ? "في وضع المسابقة: لا تُطلب صورة شخصية أو شهادة ميلاد، لكن الرقم القومي مطلوب دائمًا."
          : "في التسجيل العام: تُطلب الصورة الشخصية وشهادة الميلاد أو البطاقة."}
      </Text>

      <VolunteerForm mode={mode} onSubmit={(values) => console.log(values)} />
    </>
  );
}