import { translateDS } from "../../localization";
import React, { useEffect } from "react";
import {
  Alert,
  Badge as MBadge,
  Chip as MChip,
  CloseButton,
  Group,
  Stack,
  Text,
} from "@mantine/core";
import { Icon } from "../../icons";

/* ---------- Shared status surfaces ----------
   Mantine's `variant="light"` paints text with the palette's shade 6 (#fab005
   on #fff7e6 = 1.75:1). Every status surface below is driven by the SYS status
   tokens instead, so each pair stays >=4.5:1 in light and dark. */
type StatusKind = "ok" | "warn" | "err" | "info" | "neutral";

const STATUS: Record<StatusKind, { bg: string; ink: string; border: string }> = {
  ok: { bg: "var(--ok-bg)", ink: "var(--ok-ink)", border: "var(--ok-border)" },
  warn: { bg: "var(--warn-bg)", ink: "var(--warn-ink)", border: "var(--warn-border)" },
  err: { bg: "var(--danger-bg)", ink: "var(--danger-ink)", border: "var(--danger-border)" },
  info: { bg: "var(--info-bg)", ink: "var(--info-ink)", border: "var(--info-border)" },
  neutral: { bg: "var(--site-chip-bg)", ink: "var(--site-chip-fg)", border: "var(--site-chip-border)" },
};

const alertVars = (kind: StatusKind): React.CSSProperties =>
  ({
    "--alert-bg": STATUS[kind].bg,
    "--alert-color": STATUS[kind].ink,
    "--alert-bd": `1px solid ${STATUS[kind].border}`,
  }) as React.CSSProperties;

const badgeVars = (kind: StatusKind): React.CSSProperties =>
  ({
    "--badge-bg": STATUS[kind].bg,
    "--badge-color": STATUS[kind].ink,
    "--badge-bd": `1px solid ${STATUS[kind].border}`,
  }) as React.CSSProperties;

/* ---------- Toast ---------- */
export interface ToastProps {
  message: string;
  type?: "ok" | "err" | "info";
  onClose?: () => void;
  duration?: number;
  action?: { label: string; onClick: () => void };
}

export const Toast = ({ message, type = "ok", onClose, duration = 3000, action }: ToastProps) => {
  const kind: StatusKind = type === "err" ? "err" : type === "info" ? "info" : "ok";
  useEffect(() => {
    if (!onClose) return;
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [onClose, duration]);
  return (
    <Alert
      variant="light"
      withCloseButton
      closeButtonLabel={translateDS("إغلاق")}
      onClose={onClose}
      role="alert"
      style={alertVars(kind)}
    >
      <Group justify="space-between" gap="sm">
        <Text fz="sm">{message}</Text>
        {action && (
          <Text fz="sm" fw={600} onClick={action.onClick} style={{ cursor: "pointer" }}>
            {action.label}
          </Text>
        )}
      </Group>
    </Alert>
  );
};

export interface ToastContainerProps {
  toasts: Array<ToastProps & { id: string }>;
  onClose: (id: string) => void;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

export const ToastContainer = ({ toasts, onClose, position = "bottom-left" }: ToastContainerProps) => {
  const inset: React.CSSProperties = {
    position: "fixed",
    zIndex: 1400,
    width: "min(360px, calc(100vw - 32px))",
    ...(position.startsWith("top") ? { top: 16 } : { bottom: 16 }),
    ...(position.endsWith("left") ? { left: 16 } : { right: 16 }),
  };
  return (
    <Stack gap="xs" style={inset}>
      {toasts.map((t) => (
        <Toast key={t.id} message={t.message} type={t.type} action={t.action} onClose={() => onClose(t.id)} />
      ))}
    </Stack>
  );
};

/* ---------- Notice ---------- */
export interface NoticeProps {
  children: React.ReactNode;
  variant?: "info" | "ok" | "warn" | "err";
  title?: string;
  icon?: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export const Notice = ({
  children,
  variant = "info",
  title,
  icon,
  dismissible = false,
  onDismiss,
  className,
  style,
}: NoticeProps) => {
  const kind: StatusKind = variant === "ok" ? "ok" : variant === "warn" ? "warn" : variant === "err" ? "err" : "info";
  return (
    <Alert
      variant="light"
      title={title}
      icon={icon}
      className={className}
      style={{ ...alertVars(kind), ...style }}
      withCloseButton={dismissible}
      closeButtonLabel={translateDS("إغلاق")}
      onClose={onDismiss}
      role={variant === "err" ? "alert" : "status"}
    >
      {children}
    </Alert>
  );
};

/* ---------- Badge ---------- */
export interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "ok" | "warn" | "err" | "primary";
  size?: "sm" | "md";
  dot?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const Badge = ({ children, variant = "default", size = "md", dot, className, style }: BadgeProps) => {
  const kind: StatusKind =
    variant === "ok" ? "ok" : variant === "warn" ? "warn" : variant === "err" ? "err" : variant === "primary" ? "info" : "neutral";
  return (
    <MBadge
      variant="light"
      size={size}
      leftSection={dot ? <span style={{ width: "var(--space-1)", height: "var(--space-1)", borderRadius: 999, background: "currentColor" }} /> : undefined}
      className={className}
      style={{ ...badgeVars(kind), ...style }}
    >
      {children}
    </MBadge>
  );
};

/* ---------- Tag ---------- */
export interface TagProps {
  children: React.ReactNode;
  variant?: "default" | "ok" | "warn";
  icon?: React.ReactNode;
  removable?: boolean;
  onRemove?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export const Tag = ({ children, variant = "default", icon, removable, onRemove, className, style }: TagProps) => {
  const kind: StatusKind = variant === "ok" ? "ok" : variant === "warn" ? "warn" : "neutral";
  return (
    <MBadge
      variant="outline"
      leftSection={icon}
      rightSection={
        removable ? (
          <CloseButton size={12} onClick={onRemove} aria-label={translateDS("إزالة الوسم")} />
        ) : undefined
      }
      className={className}
      style={{ ...badgeVars(kind), "--badge-bg": "transparent", ...style } as React.CSSProperties}
    >
      {children}
    </MBadge>
  );
};

/* ---------- Chip ---------- */
export interface ChipProps {
  children: React.ReactNode;
  variant?: "default" | "outline" | "filled";
  icon?: React.ReactNode;
  selected?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  size?: "sm" | "md";
}

export const Chip = ({
  children,
  variant = "default",
  icon,
  selected = false,
  onClick,
  disabled,
  className,
  style,
  size = "md",
}: ChipProps) => (
  <MChip
    checked={selected}
    onClick={onClick}
    disabled={disabled}
    size={size}
    variant={variant === "outline" ? "outline" : variant === "filled" ? "filled" : "light"}
    icon={icon}
    className={className}
    style={style}
  >
    {children}
  </MChip>
);

export interface ChipGroupProps {
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}

export const ChipGroup = ({ children, className, ariaLabel }: ChipGroupProps) => (
  <div className={className} role="group" aria-label={ariaLabel} style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
    {children}
  </div>
);