import type { ReactNode } from "react";

export type Status = "stable" | "beta" | "utility";

export interface PropDoc {
  name: string;
  type: string;
  def?: string;
  required?: boolean;
  desc: string;
}

export interface VariantDoc {
  name: string;
  node: ReactNode;
}

export interface DocItem {
  /** Must match the exported symbol name from @sys/react. */
  name: string;
  purpose: string;
  whenUse?: string[];
  whenNot?: string[];
  props?: PropDoc[];
  variants?: VariantDoc[];
  code?: string;
  a11y?: string[];
  doDont?: { do: string; dont: string };
}

export interface DocPage {
  id: string;
  title: string;
  category: string;
  status: Status;
  purpose: string;
  items: DocItem[];
}