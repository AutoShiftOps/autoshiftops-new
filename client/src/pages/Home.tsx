import { brand } from "@shared/brand.config";
import { useEffect } from "react";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/Projects";
import { AboutSection, ContactSection, CredentialsSection, ResumeSection, WritingSection } from "@/components/Sections";
import { BackToTop, SiteFooter, SiteNav, StatusBar } from "@/components/site";
import { usePageMetadata } from "@/lib/hooks";
import { staticProfile, staticProjects } from "@/lib/staticPortfolio";

export default function Home() {
  usePageMetadata({
    title: brand.seo.title,
    description: brand.seo.description,
    canonical: brand.seo.canonicalUrl,
    image: brand.seo.ogImage,
    imageAlt: "AutoShiftOps brand mark",
    type: "website",
  });

  // GitHub Pages serves the same static content on every visit; preserve section deep links.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 60);
    return () => window.clearTimeout(t);
  }, []);

  const status = staticProfile.status;
  return (
    <div className="forest grain min-h-screen overflow-x-clip">
      <SiteNav />
      <StatusBar status={status} />
      <main>
        <Hero projects={staticProjects} status={status} />
        {staticProfile.statusNote ? (
          <div className="container-x mt-0 pt-8 lg:pt-8">
            <p className="glass-soft flex items-start gap-3 px-4 py-3 text-sm text-[var(--ink-soft)] sm:items-center">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--brand-cyan)] sm:mt-0" aria-hidden="true" />
              <span>{staticProfile.statusNote}</span>
            </p>
          </div>
        ) : null}
        <CredentialsSection />
        <ProjectsSection projects={staticProjects} />
        <WritingSection />
        <AboutSection />
        <ResumeSection cvUrl={staticProfile.cvUrl} cvFileName={staticProfile.cvFileName} cvUpdatedAt={staticProfile.cvUpdatedAt} />
        <ContactSection />
      </main>
      <SiteFooter />
      <BackToTop />
    </div>
  );
}
