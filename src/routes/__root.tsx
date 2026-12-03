import { useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { SiteHeader, SiteFooter } from "@/components/site-header";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Mridul Sharma" },
      {
        name: "description",
        content:
          "Research Collaborator at the Max Planck Institute for Intelligent Systems working on active world modeling benchmarks and POMDP world models.",
      },
      { name: "author", content: "Mridul Sharma" },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: "Mridul Sharma" },
      {
        property: "og:description",
        content:
          "Research Collaborator at MPI-IS working on world models, RL, and intelligent agents.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mridul3301.github.io/" },
      { property: "og:image", content: "https://mridul3301.github.io/preview.png" },
      { property: "og:site_name", content: "Mridul Sharma" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@mriiidullll" },
      { name: "twitter:creator", content: "@mriiidullll" },
      { name: "theme-color", content: "#faf9f6" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "me", href: "https://github.com/mridul3301" },
      { rel: "me", href: "https://x.com/mriiidullll" },
      { rel: "me", href: "https://scholar.google.com/citations?user=TSC8VqkAAAAJ" },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    document.head.querySelectorAll("[data-static-seo]").forEach((node) => node.remove());
  }, []);

  return (
    <>
      <HeadContent />
      <QueryClientProvider client={queryClient}>
        <SiteHeader />
        <main className="min-h-[calc(100dvh-4rem)]">
          {/* Required: nested routes render here. */}
          <Outlet />
        </main>
        <SiteFooter />
      </QueryClientProvider>
    </>
  );
}
