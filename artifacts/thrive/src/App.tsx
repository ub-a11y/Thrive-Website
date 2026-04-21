import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Suspense, lazy } from "react";
import Home from "@/pages/home";

const Assessment = lazy(() => import("@/pages/assessment"));
const FAQ = lazy(() => import("@/pages/faq"));
const Privacy = lazy(() => import("@/pages/privacy"));
const Terms = lazy(() => import("@/pages/terms"));
const Complaints = lazy(() => import("@/pages/complaints"));
const Events = lazy(() => import("@/pages/events"));
const Book = lazy(() => import("@/pages/book"));
const FitnessGenes = lazy(() => import("@/pages/fitnessgenes"));
const FitnessGenesBook = lazy(() => import("@/pages/fitnessgenes-book"));
const LongevityAssessment = lazy(() => import("@/pages/longevity-assessment"));
const NotFound = lazy(() => import("@/pages/not-found"));

function Router() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/book" component={Book} />
        <Route path="/assessment" component={Assessment} />
        <Route path="/faq" component={FAQ} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/complaints" component={Complaints} />
        <Route path="/events" component={Events} />
        <Route path="/fitnessgenes" component={FitnessGenes} />
        <Route path="/fitnessgenes-book" component={FitnessGenesBook} />
        <Route path="/longevity-assessment" component={LongevityAssessment} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
}

export default App;
