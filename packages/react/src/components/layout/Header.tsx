import { translateDS } from "../../localization";
import React, { useEffect, useRef, useState } from "react";
import { Phone, Mail } from "lucide-react";
import { Box, Container as MContainer, SimpleGrid } from "@mantine/core";
import { Button } from "../ui/Button";
import { Icon } from "../../icons";
import type { NavTab } from "../../types";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "../icons/brands";

export interface HeaderProps {
  siteHeading: string;
  siteTagline?: string;
  logo?: string;
  logoDark?: string;
  tabs: NavTab[];
  activeTab: NavTab["id"];
  onTabChange: (tab: NavTab["id"]) => void;
  mode: "light" | "dark";
  onModeToggle: (e: React.MouseEvent<HTMLButtonElement>) => void;
  scrolled?: boolean;
  /** Optional account/action area rendered beside the theme switch. */
  endSlot?: React.ReactNode;
  /** Optional actions rendered inside the mobile navigation drawer. */
  mobileActions?: React.ReactNode;
  /** Called when the brand/logo is clicked. */
  onBrandClick?: () => void;
  className?: string;
}

function ThemeSwitch({
  mode,
  onToggle,
  className = "",
}: {
  mode: "light" | "dark";
  onToggle: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}) {
  return (
    <button
      className={`sys-switch ${className}`}
      role="switch"
      aria-checked={mode === "dark"}
      aria-label={translateDS("التبديل بين الوضع النهاري والليلي")}
      onClick={onToggle}
    >
      <span className="sys-switch-track-icon sys-switch-track-icon--sun"><Icon name="sun" /></span>
      <span className="sys-switch-knob">
        <Icon name={mode === "light" ? "sun" : "moon"} />
      </span>
      <span className="sys-switch-track-icon sys-switch-track-icon--moon"><Icon name="moon" /></span>
    </button>
  );
}

export const Header = ({
  siteHeading,
  siteTagline,
  logo,
  logoDark,
  tabs,
  activeTab,
  onTabChange,
  mode,
  onModeToggle,
  scrolled = false,
  endSlot,
  mobileActions,
  onBrandClick,
  className = "",
}: HeaderProps) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>(".sys-mobile-close")?.focus();
    }, 40);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", handleKey);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1101px)");
    const closeOnDesktop = () => {
      if (query.matches) setMenuOpen(false);
    };
    query.addEventListener("change", closeOnDesktop);
    return () => query.removeEventListener("change", closeOnDesktop);
  }, []);

  const selectTab = (id: NavTab["id"]) => {
    onTabChange(id);
    setMenuOpen(false);
  };

  const brand = (
    <div
      className="sys-brand"
      role={onBrandClick ? "button" : undefined}
      tabIndex={onBrandClick ? 0 : undefined}
      onClick={onBrandClick}
      onKeyDown={onBrandClick ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onBrandClick(); } } : undefined}
      style={onBrandClick ? { cursor: "pointer" } : undefined}
    >
      {logo && (
        <img
          src={mode === "dark" && logoDark ? logoDark : logo}
          alt={siteHeading}
          width={44}
          height={44}
          loading="lazy"
          className="sys-brand-logo"
        />
      )}
      <div>
        <strong>{siteHeading}</strong>
        <span className="sys-brand-tagline">{siteTagline}</span>
      </div>
    </div>
  );

  return (
    <header className={`sys-header ${scrolled ? "is-scrolled" : ""} ${className}`}>
      <div className="sys-wrap">
        {brand}

        <nav className="sys-nav" aria-label={translateDS("التنقل")}>
          {tabs.map((tab) => (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "primary" : mode === "dark" ? "ghost-light" : "ghost"}
              size="sm"
              leftIcon={tab.icon}
              aria-current={activeTab === tab.id ? "page" : undefined}
              onClick={() => selectTab(tab.id)}
            >
              {tab.label}
            </Button>
          ))}
        </nav>

        <div className="sys-header-end">
          {endSlot}
          <button
            ref={menuButtonRef}
            type="button"
            className="sys-menu-toggle"
            aria-label={menuOpen ? translateDS("إغلاق قائمة التنقل") : translateDS("فتح قائمة التنقل")}
            aria-expanded={menuOpen}
            aria-controls="sys-mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
            style={{ touchAction: "manipulation" }}
          >
            <Icon name={menuOpen ? "x" : "list"} size={20} />
          </button>
          <ThemeSwitch mode={mode} onToggle={onModeToggle} className="sys-switch--header" />
        </div>
      </div>

      <button
        type="button"
        className={`sys-mobile-scrim${menuOpen ? " is-open" : ""}`}
        aria-label={translateDS("إغلاق قائمة التنقل")}
        tabIndex={menuOpen ? 0 : -1}
        onClick={() => setMenuOpen(false)}
        style={{ touchAction: "manipulation" }}
      />
      <div
        ref={panelRef}
        id="sys-mobile-nav"
        className={`sys-mobile-nav${menuOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={translateDS("قائمة التنقل")}
        aria-hidden={!menuOpen}
      >
        <div className="sys-mobile-nav-head">
          {brand}
          <button
            type="button"
            className="sys-mobile-close"
            aria-label={translateDS("إغلاق قائمة التنقل")}
            onClick={() => setMenuOpen(false)}
            style={{ touchAction: "manipulation" }}
          >
            <Icon name="x" size={18} />
          </button>
        </div>
        <nav className="sys-mobile-links" aria-label={translateDS("التنقل")}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`sys-mobile-link${activeTab === tab.id ? " is-active" : ""}`}
              aria-current={activeTab === tab.id ? "page" : undefined}
              onClick={() => selectTab(tab.id)}
              style={{ touchAction: "manipulation" }}
            >
              {tab.icon && <span className="sys-mobile-link-icon">{tab.icon}</span>}
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
        {mobileActions && (
          <div className="sys-mobile-nav-actions">
            {mobileActions}
          </div>
        )}
        <div className="sys-mobile-nav-foot">
          <div>
            <strong>{translateDS("الوضع الليلي")}</strong>
            <span>{translateDS("بدّل بين الوضع النهاري والليلي")}</span>
          </div>
          <ThemeSwitch mode={mode} onToggle={onModeToggle} />
        </div>
      </div>
    </header>
  );
};

export interface FooterSocial {
  label: string;
  href: string;
  icon: React.ReactNode;
}

export interface FooterProps {
  siteHeading: string;
  siteTagline: string;
  description?: string;
  address?: string;
  links?: Array<{ label: string; href: string }>;
  logo?: string;
  logoDark?: string;
  mode?: "light" | "dark";
  phone?: string;
  email?: string;
  social?: FooterSocial[];
  /** سطر حقوق صغير في آخر الفوتر، كل عنصر برابطه. */
  credits?: Array<{ label: string; href: string }>;
  /** روابط داخلية زي «#medical» تتنقل بين أقسام الموقع بدل ما تبقى روابط ميتة */
  onNavigate?: (href: string) => void;
  className?: string;
}

const DEFAULT_SOCIAL: FooterSocial[] = [
  { label: "فيسبوك", href: "https://www.facebook.com/share/1HrRzjLJrX/", icon: <FacebookIcon /> },
  { label: "واتساب", href: "https://whatsapp.com/channel/0029VbCwsI9J3jv81jAthX25", icon: <WhatsAppIcon /> },
  { label: "إنستجرام", href: "https://www.instagram.com/sys.youth.eg?stkn=b3I4ZGs4aXh5eDE3", icon: <InstagramIcon /> },
  { label: "تيك توك", href: "https://www.tiktok.com/@sys.youth6?_r=1", icon: <TikTokIcon /> },
  { label: "لينكدإن", href: "https://www.linkedin.com/company/sysyouthsummit/", icon: <LinkedinIcon /> },
  { label: "البريد الإلكتروني", href: "mailto:sysyouthsummit@gmail.com", icon: <Mail /> },
];

export const Footer = ({
  siteHeading,
  siteTagline,
  description = "مبادرة شبابية مصرية لصناعة الأثر.",
  address = "القاهرة، مصر",
  links = [],
  logo,
  logoDark,
  mode = "light",
  phone = "01007091685",
  email,
  social = DEFAULT_SOCIAL,
  credits = [],
  onNavigate,
  className = "",
}: FooterProps) => (
  <footer className={`sys-footer ${className}`}>
    <div className="sys-wrap">
      <div className="sys-footer-grid">
        <div className="sys-footer-brand">
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}>
          {logo && (
            <img
              src={mode === "dark" && logoDark ? logoDark : logo}
              alt={siteHeading}
              width={48}
              height={48}
              loading="lazy"
              className="sys-brand-logo"
            />
          )}
            <div style={{ minWidth: 0 }}>
              <h3 className="sys-footer-title" style={{ fontSize: "var(--text-md)", fontWeight: 900, lineHeight: 1.2, margin: 0 }}>
                {siteHeading}
              </h3>
              <p className="sys-footer-tagline" style={{ fontSize: "var(--text-xs)", marginTop: "var(--space-1)" }}>
                {siteTagline}
              </p>
            </div>
          </div>
          <p className="sys-footer-desc sys-footer-max-w" style={{ marginTop: "var(--space-3)", fontSize: "var(--text-xs)", lineHeight: 1.9 }}>
            {translateDS(description)}
          </p>
          {(phone || email) && (
            <div
              className="sys-footer-support"
              style={{ display: "grid", gap: "var(--space-2)", marginTop: "var(--space-4)", width: "fit-content", maxWidth: "100%" }}
            >
              {phone && (
                <a href={`tel:${phone}`} className="sys-footer-channel" style={{ minWidth: 0 }}>
                  <span className="sys-footer-channel-icon"><Phone size={16} /></span>
                  <span dir="ltr">{phone}</span>
                </a>
              )}
              {email && (
                <a href={`mailto:${email}`} className="sys-footer-channel" style={{ minWidth: 0 }}>
                  <span className="sys-footer-channel-icon"><Mail size={16} /></span>
                  <span dir="ltr" style={{ minWidth: 0, overflowWrap: "anywhere" }}>{email}</span>
                </a>
              )}
            </div>
          )}
        </div>

        <div className="sys-footer-col">
          <h4>{translateDS("روابط سريعة")}</h4>
          <nav aria-label={translateDS("روابط سريعة")} className="sys-footer-links">
            {links.map((link) =>
              onNavigate && link.href.startsWith("#") ? (
                <button
                  key={link.href}
                  type="button"
                  className="sys-footer-link"
                  onClick={() => onNavigate(link.href)}
                >
                  {link.label}
                </button>
              ) : (
                <a key={link.href} className="sys-footer-link" href={link.href}>
                  {link.label}
                </a>
              ),
            )}
          </nav>
        </div>

        <div className="sys-footer-col">
          <h4>{translateDS("قنوات التواصل")}</h4>
          <div style={{ marginTop: "var(--space-3)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--space-2)" }}>
            {social.filter((s) => !email || s.href !== `mailto:${email}`).map((s) => (
              <a
                key={s.label}
                className="sys-footer-channel"
                href={s.href}
                target={s.href.startsWith("mailto:") || s.href.startsWith("tel:") ? undefined : "_blank"}
                rel={s.href.startsWith("mailto:") || s.href.startsWith("tel:") ? undefined : "noopener noreferrer"}
              >
                <span className="sys-footer-channel-icon">{s.icon}</span>
                <span>{translateDS(s.label)}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="sys-footer-bottom">
        <p>© {new Date().getFullYear()} {siteHeading}{translateDS(". جميع الحقوق محفوظة.")}</p>
        <p>{translateDS("مبادرة شبابية مصرية —")} {translateDS(address)}</p>
      </div>
      {credits.length > 0 && (
        <p className="sys-footer-credit">
          <span>{translateDS("اتبنى بواسطة")}</span>
          {credits.map((credit, index) => (
            <span key={credit.href}>
              {index > 0 && <span aria-hidden="true"> · </span>}
              <a
                href={credit.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {credit.label}
              </a>
            </span>
          ))}
        </p>
      )}
    </div>
  </footer>
);

export interface SectionProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  id?: string;
  background?: "default" | "muted" | "accent";
}

export const Section = ({
  children,
  className = "",
  style,
  id,
  background = "default",
}: SectionProps) => (
  <Box
    component="section"
    className={`sys-section sys-section-${background} ${className}`}
    id={id}
    style={style}
  >
    <MContainer className="sys-wrap">{children}</MContainer>
  </Box>
);

export interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

export const Container = ({
  children,
  className = "",
  style,
  size = "xl",
}: ContainerProps) => {
  const sizeClasses = {
    sm: "sys-container-sm",
    md: "sys-container-md",
    lg: "sys-container-lg",
    xl: "sys-container-xl",
    full: "sys-container-full",
  };

  return (
    <MContainer className={`sys-wrap ${sizeClasses[size]} ${className}`} style={style}>
      {children}
    </MContainer>
  );
};

export interface GridProps {
  children: React.ReactNode;
  columns?: 1 | 2 | 3 | 4 | 5 | 6 | "auto";
  gap?: "none" | "sm" | "md" | "lg" | "xl";
  className?: string;
  style?: React.CSSProperties;
}

export const Grid = ({
  children,
  columns = 2,
  gap = "md",
  className = "",
  style,
}: GridProps) => {
const gapMap = {
  none: 0,
  sm: "8px",
  md: "var(--sys-grid-gap)",
  lg: "24px",
  xl: "32px",
} as const;  return (
    <SimpleGrid
      cols={{ base: 1, sm: columns === "auto" ? 2 : columns }}
      spacing={gapMap[gap]}
      className={`sys-grid ${className}`}
      style={style}
    >
      {children}
    </SimpleGrid>
  );
};