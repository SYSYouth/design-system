import { getUIDirection, translateDSNode } from "../../localization";
import React, { useId } from "react";
import { TextInput, Textarea as MTextarea, Select as MSelect } from "@mantine/core";
import { Mail, Phone, Link2 } from "lucide-react";
import { FIELD_PRESETS } from "../../data/fieldPresets";

const LTR_TYPES = new Set(["email", "tel", "url", "number"]);

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: React.ReactNode;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  labelDir?: "rtl" | "ltr";   // اتجاه التسمية (العنوان)
  inputDir?: "rtl" | "ltr";   // اتجاه النص داخل الحقل
  hint?: string;
  error?: string;
  success?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  startIcon?: React.ReactNode;
  hideIcon?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      hint,
      error,
      success,
      leftIcon,
      rightIcon,
      startIcon,
      hideIcon,
      className,
      id,
      required,
      type = "text",
      placeholder,
      dir,
      labelDir,
      inputDir,
      ...props
    },
    ref
  ) => {
    const autoId = useId();
    const inputId = id || autoId;
    // اتجاه الحقل الداخلي (النص داخل الـ input)
    const resolvedInputDir = inputDir ?? dir ?? FIELD_PRESETS[type]?.dir ?? (LTR_TYPES.has(type) ? "ltr" : getUIDirection());
    // اتجاه الغلاف والعلامة (العنوان)
    const resolvedLabelDir = labelDir ?? resolvedInputDir;
    const resolvedPlaceholder = placeholder ?? FIELD_PRESETS[type]?.placeholder;
    const inputMode = FIELD_PRESETS[type]?.inputMode;
    const defaultIcon =
      !hideIcon && !leftIcon && !startIcon
        ? type === "email"
          ? <Mail size={16} aria-hidden="true" />
          : type === "tel"
            ? <Phone size={16} aria-hidden="true" />
            : type === "url"
              ? <Link2 size={16} aria-hidden="true" />
              : null
        : null;
    const leadingIcon = startIcon ?? leftIcon ?? defaultIcon;
    const renderedLabel = labelDir ? <span dir={labelDir}>{translateDSNode(label)}</span> : translateDSNode(label);

    return (
      <div dir={resolvedInputDir} style={{ minWidth: 0 }}>
        <TextInput
          ref={ref}
          id={inputId}
          type={type}
          label={renderedLabel}
          required={required}
          withAsterisk={required}
          placeholder={translateDSNode(resolvedPlaceholder)}
          dir={resolvedInputDir}
          inputMode={inputMode}
          error={translateDSNode(error)}
          description={!error ? translateDSNode(success || hint) : undefined}
          leftSection={leadingIcon}
          rightSection={rightIcon}
          className={className}
          styles={{
            input: {
              textAlign: resolvedInputDir === "rtl" ? "right" : "left",
              paddingInlineStart: leadingIcon ? 44 : undefined,
              paddingInlineEnd: rightIcon ? 44 : undefined,
            },
            label: { unicodeBidi: "isolate", textAlign: resolvedLabelDir === "ltr" ? "left" : "right" },
          }}
          aria-invalid={Boolean(error)}
          aria-required={required}
          {...(props as any)}
        />
      </div>
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  labelDir?: "rtl" | "ltr";
  hint?: string;
  error?: string;
  success?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, labelDir, hint, error, success, className, id, required, dir, placeholder, ...props }, ref) => {
    const autoId = useId();
    const inputId = id || autoId;
    const resolvedDir = dir ?? getUIDirection();
    const resolvedLabelDir = labelDir ?? resolvedDir;
    return (
      <div dir={resolvedLabelDir} style={{ minWidth: 0 }}>
        <MTextarea
          ref={ref}
          id={inputId}
          label={translateDSNode(label)}
          placeholder={translateDSNode(placeholder)}
          required={required}
          withAsterisk={required}
          dir={resolvedDir}
          error={translateDSNode(error)}
          description={!error ? translateDSNode(success || hint) : undefined}
          className={className}
          {...props}
        />
      </div>
    );
  }
);
Textarea.displayName = "Textarea";

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "onChange" | "value" | "size"> {
  label?: string;
  labelDir?: "rtl" | "ltr";
  hint?: string;
  error?: string;
  success?: string;
  options: Array<{ value: string; label: string }>;
  placeholder?: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  value?: string;
  onChange?: (value: string) => void;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    { label, labelDir, hint, error, success, options, placeholder, className, id, required, dir, value, onChange, disabled, ...props },
    ref
  ) => {
    const autoId = useId();
    const inputId = id || autoId;
    const resolvedDir = dir ?? getUIDirection();
    const resolvedLabelDir = labelDir ?? resolvedDir;
    return (
      <div dir={resolvedLabelDir} style={{ minWidth: 0 }}>
        <MSelect
          ref={ref as unknown as React.Ref<HTMLInputElement>}
          id={inputId}
          label={translateDSNode(label)}
          required={required}
          withAsterisk={required}
          placeholder={translateDSNode(placeholder)}
          dir={resolvedDir}
          data={options.map(option => ({...option, label: translateDSNode(option.label)}))}
          value={value}
          onChange={(v) => onChange?.(v ?? "")}
          error={translateDSNode(error)}
          description={!error ? translateDSNode(success || hint) : undefined}
          disabled={disabled}
          className={className}
          {...(props as any)}
        />
      </div>
    );
  }
);
Select.displayName = "Select";

export interface FormRowProps {
  children: React.ReactNode;
  className?: string;
  columns?: 1 | 2 | 3 | 4;
}

export const FormRow = ({ children, className = "", columns = 2 }: FormRowProps) => (
  <div
    className={`sys-form-row sys-form-row-${columns} ${className}`}
    style={{ display: "grid", gap: "var(--sys-field-gap)", gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, max(220px, calc((100% - ${columns - 1} * var(--sys-field-gap)) / ${columns}))), 1fr))` }}
  >
    {children}
  </div>
);