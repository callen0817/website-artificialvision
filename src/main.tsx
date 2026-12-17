import { createRoot, hydrateRoot } from "react-dom/client";

import "./index.css";

const rootEl = document.getElementById("root")!;
const prerenderedRoute = rootEl.getAttribute("data-prerender-route");
const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

if (currentPath === "/admin" || currentPath === "/admin/history") {
  void import("./pages/PlatformAdmin").then(({default: Admin}) => createRoot(rootEl).render(<Admin />));
} else void import("./App.tsx").then(({default: App}) => {
if (prerenderedRoute && prerenderedRoute === currentPath && rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, <App />);
} else {
  createRoot(rootEl).render(<App />);
}
});
