import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const rootEl = document.getElementById("root")!;
const prerenderedRoute = rootEl.getAttribute("data-prerender-route");
const currentPath = window.location.pathname.replace(/\/+$/, "") || "/";

if (prerenderedRoute && prerenderedRoute === currentPath && rootEl.hasChildNodes()) {
  hydrateRoot(rootEl, <App />);
} else {
  createRoot(rootEl).render(<App />);
}
