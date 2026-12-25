import React from "react";
import { Drawer as MDrawer } from "@mantine/core";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  /** `start` = inline-start (right in RTL, left in LTR). */
  side?: "start" | "end" | "top" | "bottom";
  title?: React.ReactNode;
  size?: "xs" | "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
}

/**
 * Mantine aligns drawer panels with `justify-content: flex-start|flex-end`,
 * which is direction-aware: `position="left"` lands on the inline-start edge in
 * both LTR and RTL. Mapping `start` → `left` therefore keeps the panel on the
 * same edge as the button that opened it.
 */
export const Drawer = ({ open, onClose, side = "start", title, size = "md", children, className }: DrawerProps) => {
  const position = side === "start" ? "left" : side === "end" ? "right" : side;
  return (
    <MDrawer
      opened={open}
      onClose={onClose}
      position={position}
      title={title}
      size={size}
      radius="lg"
      className={className}
      closeButtonProps={{ "aria-label": "إغلاق" }}
    >
      {children}
    </MDrawer>
  );
};
Drawer.displayName = "Drawer";
