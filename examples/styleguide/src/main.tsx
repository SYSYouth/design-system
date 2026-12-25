import { createRoot } from "react-dom/client";
import { Notifications } from "@mantine/notifications";
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import { SysProvider } from "@sys/react";
import App from "./App";

createRoot(document.getElementById("root")!).render(
  <SysProvider direction="rtl" site="youth">
    <App />
    <Notifications />
  </SysProvider>
);