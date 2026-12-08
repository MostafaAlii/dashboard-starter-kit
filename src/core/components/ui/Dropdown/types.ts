import type {
  CSSProperties,
  ReactNode,
  HTMLAttributes,
  ButtonHTMLAttributes,
} from "react";

export type DropdownPosition =
  | "bottom-start"
  | "bottom-end"
  | "top-start"
  | "top-end";

export type DropdownSize = "sm" | "md" | "lg";

export interface DropdownProps {
  trigger: ReactNode;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  position?: DropdownPosition;
  size?: DropdownSize;
  closeOnClickOutside?: boolean;
  closeOnEscape?: boolean;
  closeOnItemClick?: boolean;
  className?: string;
  style?: CSSProperties;
  disabled?: boolean;
}

export interface DropdownHeaderProps extends HTMLAttributes<HTMLDivElement> {}

export interface DropdownItemProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "danger"
> {
  icon?: ReactNode;
  shortcut?: string;
  danger?: boolean;
}

export interface DropdownMenuProps extends HTMLAttributes<HTMLDivElement> {}

export interface DropdownSeparatorProps extends Omit<
  HTMLAttributes<HTMLHRElement>,
  "children"
> {}

export interface DropdownTriggerProps extends HTMLAttributes<HTMLDivElement> {}
