import { useSeo } from "@/hooks/use-seo";
export function NotFound() {
  useSeo({
    title: "Page Not Found",
    description: "The page you are looking for does not exist or has been moved.",
    path: "/404",
    robots: "noindex",
  });
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-foreground text-background px-6 py-3 text-sm font-medium transition-colors hover:bg-foreground/90"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}
