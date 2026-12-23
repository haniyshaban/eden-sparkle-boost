import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Site } from "./App";
import { preload, routes } from "@/site/registry";

export { pages, SITE, organization } from "@/site/pages";
export { routes };

export const ready = () => Promise.all([...routes, "404"].map(preload));

/** Renders one page to HTML at build time, so its text is in the file before any script runs. */
export const render = (url: string) =>
  renderToString(
    <StaticRouter location={url}>
      <Site />
    </StaticRouter>,
  );
