import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";

import { handleContactRequest } from "./server/contact";

/** يشغّل مسار /api/contact محليًا بنفس منطق دالة Vercel. */
function contactDevRoute(): Plugin {
  return {
    name: "wameed-contact-dev-route",
    configureServer(server) {
      server.middlewares.use("/api/contact", async (request, response) => {
        const { status, body } = await handleContactRequest(request);
        response.statusCode = status;
        response.setHeader("Content-Type", "application/json; charset=utf-8");
        response.setHeader("Cache-Control", "no-store");
        response.end(JSON.stringify(body));
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // يجعل متغيرات .env متاحة لدالة التواصل المحلية كما في Vercel.
  const env = loadEnv(mode, process.cwd(), "");
  for (const key of ["TELEGRAM_BOT_TOKEN", "TELEGRAM_CHAT_ID"] as const) {
    const value = env[key]?.trim();
    if (!process.env[key] && value) process.env[key] = value;
  }

  return {
    plugins: [react(), tailwindcss(), contactDevRoute()],
  };
});
