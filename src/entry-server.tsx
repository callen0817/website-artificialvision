import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppContent } from "./App";
import { buildStructuredData, getCanonicalUrl, getRouteSeo, prerenderRoutes } from "./data/seo";

export { prerenderRoutes };

export function render(url: string) {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppContent />
    </StaticRouter>
  );
  const seo = getRouteSeo(url);
  const canonical = getCanonicalUrl(url);
  const jsonLd = buildStructuredData(url, seo);

  return { html, seo, canonical, jsonLd };
}
