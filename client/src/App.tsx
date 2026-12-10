import ErrorBoundary from "./components/ErrorBoundary";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Privacy from "./pages/Privacy";

export default function App({ pathname }: { pathname: string }) {
  const route = pathname.replace(/\/+$/, "") || "/";
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <LanguageProvider>
          {route === "/" || route === "/index.html" ? (
            <Home />
          ) : route === "/privacidade" ? (
            <Privacy />
          ) : (
            <NotFound />
          )}
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
