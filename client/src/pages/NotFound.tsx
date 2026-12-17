import { brand } from "@shared/brand.config";
import { Link } from "wouter";
import { SiteNav } from "@/components/site";
import { usePageMetadata } from "@/lib/hooks";

export default function NotFound() {
  usePageMetadata({
    title: `Page not found — ${brand.seo.siteName}`,
    description: "The requested AutoShiftOps page could not be found.",
    canonical: null,
    image: brand.seo.ogImage,
    imageAlt: "AutoShiftOps brand mark",
    noindex: true,
  });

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
