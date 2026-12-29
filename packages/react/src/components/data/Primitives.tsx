import { translateDS } from "../../localization";
import React, { useId } from "react";
import {
  Divider as MDivider,
  Avatar as MAvatar,
  TextInput,
  ActionIcon,
} from "@mantine/core";
import { Icon } from "../../icons";

/* ---------- Divider ---------- */
export interface DividerProps {
  vertical?: boolean;
  className?: string;
}

export const Divider = ({ vertical = false, className }: DividerProps) => (
  <MDivider orientation={vertical ? "vertical" : "horizontal"} className={className} role="separator" />
);
Divider.displayName = "Divider";

/* ---------- Avatar ---------- */
export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const Avatar = ({ src, alt, name, size = "md", className }: AvatarProps) => {
  const px = size === "sm" ? 32 : size === "lg" ? 56 : 40;
  return (
    <MAvatar
      src={src}
      alt={alt ?? name}
      size={px}
      radius="xl"
      color="primary"
      className={className}
      name={name}
    >
      {name ? name.trim().charAt(0) : "?"}
    </MAvatar>
  );
};
Avatar.displayName = "Avatar";

/* ---------- Search ---------- */
export interface SearchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  onClear?: () => void;
}

export const Search = React.forwardRef<HTMLInputElement, SearchProps>(
  ({ onClear, className, id, dir, value, onChange, placeholder = "بحث…", ...props }, ref) => {
    const autoId = useId();
    const inputId = id || autoId;
    return (
      <TextInput
        ref={ref}
        id={inputId}
        type="search" size="md"
        placeholder={placeholder}
        aria-label={placeholder}
        dir={dir ?? "rtl"}
        value={value}
        onChange={onChange}
        leftSection={<Icon name="search" size={20} />}
        rightSection={
          value ? (
            <ActionIcon size={32} variant="subtle" onClick={onClear} aria-label={translateDS("مسح البحث")}>
              <Icon name="x" size={16} />
            </ActionIcon>
          ) : undefined
        }
        className={className}
        {...(props as any)}
      />
    );
  }
);
Search.displayName = "Search";