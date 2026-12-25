import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { SysProvider } from "@sys/react";
import { registry } from "./registry";

const items = registry.flatMap((p) => p.items);

describe("registry renders", () => {
  it.each(items)("renders $name", (item) => {
    const node = item.variants?.[0]?.node;
    if (!node) return;
    render(
      <MemoryRouter>
        <SysProvider>{node}</SysProvider>
      </MemoryRouter>,
    );
  });
});