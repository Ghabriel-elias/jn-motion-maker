import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource-variable/manrope";

import App from "@/app";
import RootLayout from "@/app/_layout";
import "@/style/global.css";
import { setupCleanAnchors } from "@/utils/anchors";

setupCleanAnchors();

const root = document.getElementById("root");

if (root) {
  createRoot(root).render(
    <StrictMode>
      <RootLayout>
        <App />
      </RootLayout>
    </StrictMode>,
  );
}
