import React, { useId } from "react";
import { Checkbox as MCheckbox, Radio as MRadio, RadioGroup as MRadioGroup, Switch as MSwitch } from "@mantine/core";

/* ---------- Checkbox ---------- */
export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: React.ReactNode;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  indeterminate?: boolean;
  variant?: "default" | "card";
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, indeterminate, variant = "default", className, id, ...props }, ref) => {
    const autoId = useId();
    const inputId = id || autoId;
    return (
      <MCheckbox
        ref={ref}
        id={inputId}
        label={label}
        indeterminate={indeterminate}
        className={variant === "card" ? `sys-choice-card ${className ?? ""}`.trim() : className}
        {...(props as any)}
      />
    );
  }
);
Checkbox.displayName = "Checkbox";

/* ---------- Radio ---------- */
export interface RadioProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  variant?: "default" | "card";
}

export const Radio = React.forwardRef<HTMLInputElement, RadioProps>(
  ({ label, variant = "default", className, id, ...props }, ref) => {
    const autoId = useId();
    const inputId = id || autoId;
    return (
      <MRadio
        ref={ref}
        id={inputId}
        label={label}
        className={variant === "card" ? `sys-choice-card ${className ?? ""}`.trim() : className}
        {...(props as any)}
      />
    );
  }
);
Radio.displayName = "Radio";

/* ---------- RadioGroup ---------- */
export interface RadioGroupProps {
  name: string;
  value?: string;
  onChange?: (value: string) => void;
  children: React.ReactNode;
  ariaLabel?: string;
  dir?: "rtl" | "ltr";
  variant?: "default" | "card";
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export const RadioGroup = ({
  name,
  value,
  onChange,
  children,
  ariaLabel,
  dir,
  orientation = "horizontal",
  className,
}: RadioGroupProps) => (
  <MRadioGroup
    name={name}
    value={value}
    onChange={onChange}
    dir={dir}
    aria-label={ariaLabel}
    className={className}
    style={{ display: "flex", flexDirection: orientation === "vertical" ? "column" : "row", gap: "var(--space-3)" }}
  >
    {children}
  </MRadioGroup>
);
RadioGroup.displayName = "RadioGroup";

/* ---------- Switch (toggle) ---------- */
export interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: React.ReactNode;
  disabled?: boolean;
  id?: string;
  className?: string;
}

export const Switch = ({ checked, onChange, label, disabled, id, className }: SwitchProps) => {
  const autoId = useId();
  const switchId = id || autoId;
  return (
    <MSwitch
      id={switchId}
      checked={checked}
      onChange={(e) => onChange(e.currentTarget.checked)}
      label={label}
      disabled={disabled}
      className={className}
    />
  );
};
Switch.displayName = "Switch";