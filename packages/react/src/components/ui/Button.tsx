import React from "react";
import { Button as MButton, Group } from "@mantine/core";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "primary-blue"
    | "dark"
    | "outline"
    | "outline-light"
    | "ghost"
    | "ghost-light"
    | "icon";
  size?: "xs" | "sm" | "md" | "lg";
  block?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  /** Render the button in the destructive (error/red) color. */
  danger?: boolean;
}

type MantineVariant = "filled" | "light" | "outline" | "default" | "subtle" | "transparent" | "white";

const VARIANTS: Record<
  NonNullable<ButtonProps["variant"]>,
  { variant: MantineVariant; color: string }
> = {
  primary: { variant: "filled", color: "primary" },
  "primary-blue": { variant: "filled", color: "primary" },
  dark: { variant: "filled", color: "neutral" },
  outline: { variant: "outline", color: "primary" },
  "outline-light": { variant: "outline", color: "white" },
  ghost: { variant: "subtle", color: "primary" },
  "ghost-light": { variant: "subtle", color: "white" },
  icon: { variant: "default", color: "primary" },
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      block = false,
      loading = false,
      leftIcon,
      rightIcon,
      danger = false,
      children,
      className,
      type = "button",
      ...props
    },
    ref
  ) => {
    const v = VARIANTS[variant] ?? VARIANTS.primary;
    return (
      <MButton
        ref={ref}
        type={type}
        variant={v.variant}
        color={danger ? "error" : v.color}
        size={size}
        fullWidth={block}
        loading={loading}
        leftSection={leftIcon}
        rightSection={rightIcon}
        className={className}
        data-danger={danger ? "true" : undefined}
        data-sys-variant={variant}
        {...props}
      >
        {children}
      </MButton>
    );
  }
);
Button.displayName = "Button";

export interface ButtonGroupProps {
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}

export const ButtonGroup = ({ children, className, ariaLabel }: ButtonGroupProps) => (
  <Group className={className} aria-label={ariaLabel} gap="xs">
    {children}
  </Group>
);