import React from "react";
import { Modal as MModal } from "@mantine/core";

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  zIndex?: number;
}

export const Modal = ({ open, onClose, title, children, className, size = "md", zIndex }: ModalProps) => (
  <MModal
    opened={open}
    onClose={onClose}
    title={title}
    radius="lg"
    className={className}
    size={size}
    zIndex={zIndex}
    centered
    closeButtonProps={{ "aria-label": "إغلاق" }}
  >
    {children}
  </MModal>
);

Modal.displayName = "Modal";
