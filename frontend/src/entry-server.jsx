import React from "react";
import { renderToString } from "react-dom/server";
import App from "./App.jsx";
export { ALL_PATHS, getSeo, getSchema, SITE } from "./data/seo";
export const render = (path) => renderToString(<App initialPath={path} />);
export { SCENES } from "./world/scenes";
