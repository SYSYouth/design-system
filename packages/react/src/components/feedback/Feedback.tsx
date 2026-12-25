import React from "react";
import {
  Skeleton as MSkeleton,
  Progress as MProgress,
  Tooltip as MTooltip,
  Stack,
  Text,
  ThemeIcon,
  Group,
} from "@mantine/core";
import { Button } from "../ui/Button";

/* ---------- Skeleton ---------- */
export interface SkeletonProps {
  width?: React.CSSProperties["width"];
  height?: React.CSSProperties["height"];
  circle?: boolean;
  className?: string;
}

export const Skeleton = ({ width, height, circle, className }: SkeletonProps) => (
  <MSkeleton width={width} height={height} radius={circle ? "xl" : "sm"} className={className} aria-hidden="true" />
);
Skeleton.displayName = "Skeleton";

/* ---------- Progress ---------- */
export interface ProgressProps {
  value?: number;
  max?: number;
  indeterminate?: boolean;
  label?: string;
  className?: string;
}

export const Progress = ({ value = 0, max = 100, indeterminate, label, className }: ProgressProps) => {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <MProgress
      value={pct}
      animated={indeterminate}
      aria-label={label}
      aria-valuenow={indeterminate ? undefined : Math.round(pct)}
      className={className}
      color="primary"
      size="md"
    />
  );
};
Progress.displayName = "Progress";

/* ---------- EmptyState ---------- */
export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  body?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState = ({ icon, title, body, action, className }: EmptyStateProps) => (
  <Stack align="center" gap="xs" className={className} py="xl">
    {icon && (
      <ThemeIcon variant="light" radius="xl" size={56}>
        {icon}
      </ThemeIcon>
    )}
    <Text fw={700}>{title}</Text>
    {body && (
      <Text c="dimmed" ta="center">
        {body}
      </Text>
    )}
    {action && <div>{action}</div>}
  </Stack>
);
EmptyState.displayName = "EmptyState";

/* ---------- ErrorState ---------- */
export interface ErrorStateProps {
  title?: string;
  body?: React.ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
}

export const ErrorState = ({
  title = "حدث خطأ",
  body,
  onRetry,
  retryLabel = "إعادة المحاولة",
  className,
}: ErrorStateProps) => (
  <Stack align="center" gap="xs" className={className} py="xl" role="alert">
    <span className="sys-status-icon sys-status-icon--danger" aria-hidden="true">
      !
    </span>
    <Text fw={700}>{title}</Text>
    {body && (
      <Text c="dimmed" ta="center">
        {body}
      </Text>
    )}
    {onRetry && (
      <Button variant="outline" size="sm" onClick={onRetry}>
        {retryLabel}
      </Button>
    )}
  </Stack>
);
ErrorState.displayName = "ErrorState";

/* ---------- Tooltip ---------- */
export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactNode;
  side?: "top" | "bottom" | "start" | "end";
  className?: string;
}

export const Tooltip = ({ content, children, side = "top", className }: TooltipProps) => {
  const position =
    side === "start" ? "right" : side === "end" ? "left" : side;
  return (
    <MTooltip label={content} position={position} withArrow className={className}>
      <Group gap={0}>{children}</Group>
    </MTooltip>
  );
};
Tooltip.displayName = "Tooltip";