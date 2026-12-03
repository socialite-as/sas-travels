import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { Toaster } from "@/components/ui/sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { ThemeProvider } from "@/lib/theme-provider";
import { AuthProvider } from "@/lib/auth-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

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
          <Link to="/" className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a href="/" className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent">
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
      { title: "SAS Travels — Luxury Tours in Egypt & Beyond" },
      { name: "description", content: "SAS Travels crafts private, expert-led journeys across Egypt and the world. Discover curated tours, custom itineraries, and concierge-grade planning." },
      { name: "author", content: "SAS Travels" },
      { name: "theme-color", content: "#0a2a2f" },
      { property: "og:site_name", content: "SAS Travels" },
      { property: "og:title", content: "SAS Travels — Luxury Tours in Egypt & Beyond" },
      { property: "og:description", content: "Private, expert-led journeys across Egypt and the world." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/__l5e/assets-v1/12782845-78e2-4600-bc0e-28cb6f029c95/sas-travels-logo.png" },
      { rel: "apple-touch-icon", href: "/__l5e/assets-v1/12782845-78e2-4600-bc0e-28cb6f029c95/sas-travels-logo.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "preconnect", href: "https://images.unsplash.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify([
          {
            "@context": "https://schema.org",
            "@type": "TravelAgency",
            name: "SAS Travels",
            url: "https://www.sastoursandtravels.com",
            logo: "https://www.sastoursandtravels.com/__l5e/assets-v1/12782845-78e2-4600-bc0e-28cb6f029c95/sas-travels-logo.png",
            description:
              "SAS Travels crafts private, expert-led journeys across coastal Karnataka, India and the world.",
            email: "info@sastoursandtravels.com",
            telephone: "+91 72047 51900",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Office No. 9-83-G7, Ground Floor, City Point, Govt Junior College Road",
              addressLocality: "Byndoor",
              addressRegion: "Karnataka",
              postalCode: "576214",
              addressCountry: "IN",
            },
            geo: { "@type": "GeoCoordinates", latitude: 13.8667, longitude: 74.6333 },
            areaServed: [
              { "@type": "City", name: "Byndoor" },
              { "@type": "City", name: "Udupi" },
              { "@type": "City", name: "Mangaluru" },
              { "@type": "AdministrativeArea", name: "Udupi District" },
              { "@type": "AdministrativeArea", name: "Dakshina Kannada" },
              { "@type": "State", name: "Karnataka" },
            ],
            priceRange: "₹₹–₹₹₹₹",
            currenciesAccepted: "INR",
            knowsAbout: ["Coastal Karnataka tours", "Udupi temple tours", "Mangalore tour packages", "Corporate offsites", "Egypt tour packages", "Dubai holidays"],
            contactPoint: {
              "@type": "ContactPoint",
              telephone: "+91 72047 51900",
              contactType: "customer service",
              areaServed: "IN",
              availableLanguage: ["English", "Kannada", "Hindi", "Tulu"],
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "SAS Travels",
            url: "https://www.sastoursandtravels.com",
            potentialAction: {
              "@type": "SearchAction",
              target: "https://www.sastoursandtravels.com/destinations?q={search_term_string}",
              "query-input": "required name=search_term_string",
            },
          },
        ]),
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="system">
        <AuthProvider>
          <div className="flex min-h-screen flex-col bg-background text-foreground">
            <SiteHeader />
            <main className="flex-1">
              <Outlet />
            </main>
            <SiteFooter />
          </div>
          <WhatsAppButton />
          <Toaster richColors position="top-right" />
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
