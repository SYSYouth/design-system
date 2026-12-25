import React, { Component } from "react";
import { Link, Route, Routes, useParams } from "react-router-dom";
import { Text } from "@mantine/core";
import { Drawer } from "@sys/react";
import { useDisclosure } from "@mantine/hooks";
import {
  ComponentPageView,
  ScrollToTop,
  SearchDialog,
  Sidebar,
  TopBar,
  usePageMeta,
  useSearchHotkey,
} from "./components/docs";
import { findPage, registry } from "./registry";
import { OverviewPage } from "./pages/Overview";
import { FoundationsPage } from "./pages/Foundations";
import { PatternsPage } from "./pages/Patterns";
import { TokensPage } from "./pages/Tokens";
import { VolunteerFormPage } from "./pages/VolunteerFormPage";
import { RichEditorPage } from "./pages/RichEditorPage";
import { EditableTablePage } from "./pages/EditableTablePage";
import { ArticlePageDemo } from "./pages/ArticlePageDemo";
import { AdminPanelPage } from "./pages/AdminPanelPage";
import { DomainGallery } from "./pages/DomainGallery";
import { AdvancedComponentsPage } from "./pages/AdvancedComponentsPage";
import "./styles.css";

function ComponentRoute() {
  const { id } = useParams();
  const page = id ? findPage(id) : undefined;
  if (!page) return <NotFound />;
  return <ComponentPageView page={page} />;
}

function NotFound() {
  const suggestions = registry.slice(0, 4);
  return (
    <div className="doc-notfound">
      <span className="doc-notfound-code">404</span>
      <Text fw={700} fz="1.2rem">
        الصفحة غير موجودة
      </Text>
      <Text c="dimmed">
        الرابط الذي طلبته غير موجود في توثيق نظام التصميم. جرّب أحد هذه الأقسام:
      </Text>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {[
          { to: "/", label: "نظرة عامة" },
          { to: "/foundations/colors", label: "الأسس" },
          { to: "/tokens", label: "التوكنات" },
          { to: "/patterns", label: "الأنماط" },
        ].map((l) => (
          <Link key={l.to} to={l.to} className="doc-notfound-link">
            {l.label}
          </Link>
        ))}
      </div>
      <Text c="dimmed" fz="sm" mt="sm">
        أو ابدأ من أحد المكوّنات:
      </Text>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        {suggestions.map((p) => (
          <Link key={p.id} to={`/components/${p.id}`} className="doc-cat-link">
            {p.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

class ErrorBoundary extends Component<{ children: React.ReactNode }, { error: Error | null }> {
  state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  render() {
    if (this.state.error) {
      return (
        <div className="doc-notfound" role="alert">
          <Text fw={700} fz="1.2rem">
            حدث خطأ في هذا القسم
          </Text>
          <Text c="dimmed" fz="sm">
            {this.state.error.message}
          </Text>
          <Link to="/">العودة للرئيسية</Link>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [searchOpen, { open: openSearch, close: closeSearch }] = useDisclosure(false);
  const [navOpen, { open: openNav, close: closeNav }] = useDisclosure(false);
  useSearchHotkey(openSearch);
  usePageMeta();

  return (
    <>
      <a className="sys-skip-link" href="#doc-main">
        تخطَّ إلى المحتوى
      </a>
      <TopBar onOpenSearch={openSearch} onOpenNav={openNav} />

      <div className="doc-layout">
        <aside className="doc-sidebar-desktop">
          <Sidebar />
        </aside>

        <main id="doc-main" className="doc-main">
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<OverviewPage />} />
              <Route path="/foundations/:kind" element={<FoundationsRoute />} />
              <Route path="/components/:id" element={<ComponentRoute />} />
              <Route path="/tokens" element={<TokensPage />} />
              <Route path="/patterns" element={<PatternsPage />} />
              <Route path="/volunteer-form" element={<VolunteerFormPage />} />
              <Route path="/rich-editor" element={<RichEditorPage />} />
              <Route path="/editable-table" element={<EditableTablePage />} />
              <Route path="/article" element={<ArticlePageDemo />} />
              <Route path="/admin" element={<AdminPanelPage />} />
              <Route path="/sys-components" element={<DomainGallery />} />
              <Route path="/advanced-components" element={<AdvancedComponentsPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ErrorBoundary>
        </main>
      </div>

      <Drawer open={navOpen} onClose={closeNav} side="start" size="xs" title="أقسام التوثيق">
        <Sidebar onNavigate={closeNav} />
      </Drawer>

      <SearchDialog opened={searchOpen} onClose={closeSearch} />
      <ScrollToTop />
    </>
  );
}

function FoundationsRoute() {
  const { kind } = useParams();
  return <FoundationsPage kind={kind ?? "colors"} />;
}
