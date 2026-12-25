import React from "react";
import { MantineProvider, DirectionProvider } from "@mantine/core";
import { render as rtlRender, type RenderOptions } from "@testing-library/react";

const Wrapper = ({ children }: { children: React.ReactNode }) => (
  <DirectionProvider initialDirection="rtl" detectDirection={false}>
    <MantineProvider>{children}</MantineProvider>
  </DirectionProvider>
);

export function render(ui: React.ReactElement, options?: RenderOptions) {
  return rtlRender(ui, { wrapper: Wrapper, ...options });
}

export * from "@testing-library/react";