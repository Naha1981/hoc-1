import { Switch, Route, Router as WouterRouter } from "wouter";
import { Toaster } from "sonner";
import { Index } from "@/pages/Index";
import { Services } from "@/pages/Services";
import { CaseStudy } from "@/pages/CaseStudy";
import { Projects } from "@/pages/Projects";
import { ProjectDetail } from "@/pages/ProjectDetail";
import { Gallery } from "@/pages/Gallery";
import { Request } from "@/pages/Request";
import { NotFound } from "@/pages/NotFound";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Index} />
      <Route path="/services" component={Services} />
      <Route path="/case-study" component={CaseStudy} />
      <Route path="/projects" component={Projects} />
      <Route path="/projects/:slug" component={ProjectDetail} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/request" component={Request} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
      <Toaster />
    </WouterRouter>
  );
}

export default App;
