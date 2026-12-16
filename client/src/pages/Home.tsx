import { brand } from "@shared/brand.config";
import { useEffect } from "react";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/Projects";
import { AboutSection, ContactSection, CredentialsSection, WritingSection } from "@/components/Sections";
import { SiteFooter, SiteNav, StatusBar, StatusPill } from "@/components/site";
import { usePageTitle } from "@/lib/hooks";
import { staticProfile, staticProjects } from "@/lib/staticPortfolio";

export default function Home() {
  usePageTitle(brand.seo.title);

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
        <Hero projects={staticProjects} status={status} cvUrl={staticProfile.cvUrl} cvFileName={staticProfile.cvFileName} />
        {staticProfile.statusNote ? (
          <div className="container-x mt-4 lg:mt-10">
            <p className="glass-soft flex flex-col items-start gap-3 px-5 py-4 text-[1.05rem] sm:flex-row sm:items-center sm:gap-5 md:px-7 md:py-5">
              <StatusPill status={status} className="shrink-0" />
              <span>{staticProfile.statusNote}</span>
            </p>
          </div>
        ) : null}
        <ProjectsSection projects={staticProjects} />
        <CredentialsSection />
        <WritingSection />
        <AboutSection cvUrl={staticProfile.cvUrl} cvFileName={staticProfile.cvFileName} cvUpdatedAt={staticProfile.cvUpdatedAt} />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
