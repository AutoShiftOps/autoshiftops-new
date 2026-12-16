import { brand } from "@shared/brand.config";
import { useEffect } from "react";
import { Link } from "wouter";
import { SiteNav } from "@/components/site";

// Hosting answers this path with HTTP 404 while still serving the app.
const NOT_FOUND_PATH = "/404";

// Render for unknown routes and for items the server confirmed missing (e.g. `/work/:slug`).
// The redirect is irreversible: never render while loading, on other errors, or before auth resolves.
export default function NotFound() {
  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    // Full-page navigation: a client-side route change sends no request, so no 404 status.
    if (window.location.pathname.replace(/\/$/, "") !== NOT_FOUND_PATH) {
      window.location.replace(NOT_FOUND_PATH);
    }
    return () => robots.remove();
  }, []);

  return (
    <div className="forest grain min-h-screen">
      <SiteNav />
      <main className="container-x py-20 md:py-32">
        <div className="glass mx-auto max-w-[720px] p-8 md:p-12">
          <div className="mono text-[1.1rem] text-[var(--brand-magenta)]">404</div>
          <h1 className="display mt-4 text-[44px] md:text-[64px]">This page took the day off.</h1>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/" className="btn btn-amber">
              Back to {brand.shortName}'s work
            </Link>
            <a href={`mailto:${brand.contact.email}`} className="btn btn-quiet">
              Email me
            </a>
          </div>
        </div>
      </main>
    </div>
  );
}
