import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import { SiteContentContext, useLoadedSiteContent } from "./hooks/useSiteContent";

const AdminPage = lazy(() => import("./pages/Admin"));

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/admin"}>
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-foreground/60">Carregando painel...</div>}>
          <AdminPage />
        </Suspense>
      </Route>
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const content = useLoadedSiteContent();
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <SiteContentContext.Provider value={content}>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </SiteContentContext.Provider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
