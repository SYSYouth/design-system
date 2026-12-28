import React from "react";
import { Card as MCard, Group, Text, ThemeIcon } from "@mantine/core";

export interface CardProps {
  children: React.ReactNode;
  variant?: "default" | "alt" | "dark" | "track";
  lift?: boolean;
  className?: string;
  style?: React.CSSProperties;
  padding?: "none" | "sm" | "md" | "lg";
  onClick?: () => void;
}

const PADDING = {
  none: 0,
  sm: "var(--sys-card-padding-sm)",
  md: "var(--sys-card-padding-md)",
  lg: "var(--sys-card-padding-lg)",
} as const;

export const Card = ({
  children,
  variant = "default",
  lift = false,
  className,
  style,
  padding = "md",
  onClick,
}: CardProps) => {
  const bg =
    variant === "dark"
      ? "var(--site-inverse-bg)"
      : variant === "alt" || variant === "track"
        ? "var(--site-card-alt)"
        : "var(--site-card)";
  const fg = variant === "dark" ? "var(--site-inverse-fg)" : undefined;
  return (
    <MCard
      withBorder
      radius="lg"
      padding={PADDING[padding]}
      shadow={lift ? "md" : "xs"}
      className={className}
      data-sys-card={variant}
      data-sys-lift={lift ? "true" : undefined}
      style={{ backgroundColor: bg, color: fg, cursor: onClick ? "pointer" : undefined, ...style }}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? "تفاصيل" : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {children}
    </MCard>
  );
};

export interface CardHeaderProps {
  title: string;
  subtitle?: React.ReactNode;
  number?: number;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export const CardHeader = ({ title, subtitle, number, icon, action, className }: CardHeaderProps) => (
  <Group justify="space-between" wrap="wrap" gap="sm" className={className} mb="sm">
    <Group gap="sm" wrap="nowrap" style={{ minWidth: 0 }}>
      {number !== undefined && (
        <ThemeIcon variant="light" radius="xl">
          {number}
        </ThemeIcon>
      )}
      {icon && (
       <ThemeIcon className="sys-card-header-icon" variant="light" radius="md" size="var(--sys-card-icon-size)">
          {icon}
        </ThemeIcon>
      )}
      <div style={{ minWidth: 0 }}>
        <Text fw={700} style={{ lineHeight: 1.3 }}>
          {title}
        </Text>
        {subtitle && (
          <Text fz="sm" c="dimmed">
            {subtitle}
          </Text>
        )}
      </div>
    </Group>
    {action}
  </Group>
);

export interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export const CardContent = ({ children, className }: CardContentProps) => (
  <div className={className}>{children}</div>
);

export interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
  align?: "start" | "center" | "end" | "between";
}

export const CardFooter = ({ children, className, align = "start" }: CardFooterProps) => (
  <Group
    className={className}
    mt="md"
    justify={align === "between" ? "space-between" : align === "end" ? "flex-end" : align === "center" ? "center" : "flex-start"}
  >
    {children}
  </Group>
);

export interface StatCardProps {
  value: string | number;
  label: string;
  trend?: { value: string; positive: boolean };
  icon?: React.ReactNode;
  index?: number;
  className?: string;
}

export const StatCard = ({ value, label, trend, icon, index = 0, className }: StatCardProps) => (
  <MCard withBorder radius="lg" padding="16px" shadow="xs" className={className}>
    <Group gap="12px" wrap="nowrap">
      {icon && (
        <ThemeIcon variant="light" radius="md" size={40}>
          {icon}
        </ThemeIcon>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        <Text fw={900} fz="1.4rem" style={{ lineHeight: 1.2 }}>
          {value}
        </Text>
        <Text fz="xs" c="dimmed">
          {label}
        </Text>
      </div>
      {trend && (
        <Text fz="2xs" fw={700} c={trend.positive ? "var(--ok)" : "var(--danger)"} style={{ whiteSpace: "nowrap" }}>
          {trend.value}
        </Text>
      )}
    </Group>
  </MCard>
);