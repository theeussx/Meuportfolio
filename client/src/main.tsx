import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

const container = document.getElementById("root")!;
const app = <App pathname={window.location.pathname} />;

const route = window.location.pathname.replace(/\/+$/, "") || "/";
const page =
  route === "/" || route === "/index.html"
    ? "home"
    : route === "/privacidade"
      ? "privacy"
      : "not-found";

if (container.hasChildNodes() && container.dataset.page === page) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
