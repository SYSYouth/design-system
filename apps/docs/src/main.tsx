import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Notifications } from "@mantine/notifications";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/charts/styles.css";
import "@sys/styles/index.css";
import { SysProvider } from "@sys/react";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <SysProvider direction="rtl" site="youth">
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
    <Notifications />
  </SysProvider>
);
