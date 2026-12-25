import { notifications } from "@mantine/notifications";

export interface ToastOptions {
  title?: string;
  message: string;
  autoClose?: number | false;
}

/**
 * إعلان الرسائل لقارئ الشاشة عبر منطقة حيّة واحدة (WCAG 4.1.3).
 * Mantine notifications لا تضيف role/aria-live تلقائيًا، فنكتب النص في
 * #sys-live-region (تُنشأ هنا لو الصفحة لم توفرها).
 */
function announce(message: string) {
  if (typeof document === "undefined") return;
  let el = document.getElementById("sys-live-region");
  if (!el) {
    el = document.createElement("div");
    el.id = "sys-live-region";
    el.className = "sys-sr-only";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.setAttribute("aria-atomic", "true");
    document.body.appendChild(el);
  }
  el.textContent = "";
  window.setTimeout(() => {
    el!.textContent = message;
  }, 50);
}

/**
 * SYS toast bridge over Mantine notifications.
 * Requires the consumer to render <Notifications /> from @mantine/notifications.
 */
export const toast = {
  success: ({ title, message, autoClose = 3000 }: ToastOptions) => {
    announce(title ? `${title}: ${message}` : message);
    return notifications.show({ color: "primary", icon: undefined, title, message, autoClose });
  },
  // 10 ثوانٍ: المستخدم محتاج وقت يقرأ سبب الخطأ قبل ما يختفي.
  error: ({ title, message, autoClose = 10000 }: ToastOptions) => {
    announce(title ? `${title}: ${message}` : message);
    return notifications.show({ color: "red", title, message, autoClose });
  },
  info: ({ title, message, autoClose = 3000 }: ToastOptions) => {
    announce(title ? `${title}: ${message}` : message);
    return notifications.show({ color: "blue", title, message, autoClose });
  },
  hide: (id: string) => notifications.hide(id),
  clean: () => notifications.clean(),
};

export { notifications };