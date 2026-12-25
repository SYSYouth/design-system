import "@sys/styles/index.css";
import "./demo.css";
import { useState } from "react";
import { Header, Footer, useMode, Toast } from "@sys/react";
import type { NavTab } from "@sys/react";
import { ComponentsPage, FormsPage, MotionPage } from "./pages/ShowcasePages";
import { DashboardPage } from "./pages/DashboardPage";

type DemoTab = "components" | "forms" | "dashboard" | "motion";

const navTabs: Array<{ id: DemoTab; label: string }> = [
  { id: "components", label: "العناصر" },
  { id: "forms", label: "النماذج والحقول" },
  { id: "dashboard", label: "لوحة التحكم" },
  { id: "motion", label: "الحالات والحركة" },
];

const renderPage = (tab: DemoTab) => {
  switch (tab) {
    case "components":
      return <ComponentsPage />;
    case "forms":
      return <FormsPage />;
    case "dashboard":
      return <DashboardPage />;
    case "motion":
      return <MotionPage />;
  }
};

export default function App() {
  const { mode, toggleMode } = useMode();
  const [tab, setTab] = useState<DemoTab>("components");
  const [toast, setToast] = useState<{ msg: string; kind: "ok" | "err" } | null>(null);
  const showToast = (msg: string, kind: "ok" | "err" = "ok") => setToast({ msg, kind });
  const hideToast = () => setToast(null);

  return (
    <>
      <a className="sys-skip-link" href="#main-content">تخطَّ إلى المحتوى</a>
      <Header
          siteHeading="SYS Design System"
          siteTagline="مكتبة تصميم مستقلة · Cairo · RTL"
          tabs={navTabs.map((t) => ({ id: t.id as unknown as NavTab["id"], label: t.label }))}
          activeTab={tab as unknown as NavTab["id"]}
          onTabChange={(id) => setTab(id as unknown as DemoTab)}
          mode={mode}
          onModeToggle={toggleMode}
        />
        <div id="main-content" className="sys-page-enter">
          {renderPage(tab)}
        </div>
        <Footer siteHeading="SYS Design System" siteTagline="مكتبة تصميم مستقلة · Cairo · RTL" onNavigate={(id) => setTab(id as unknown as DemoTab)} />
      {toast && <Toast message={toast.msg} type={toast.kind} onClose={hideToast} />}
    </>
  );
}