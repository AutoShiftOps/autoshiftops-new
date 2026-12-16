import { brand, type StatusKey } from "@shared/brand.config";
import { useEffect } from "react";
import { Hero } from "@/components/Hero";
import { ProjectsSection } from "@/components/Projects";
import { AboutSection, ContactSection, CredentialsSection, WritingSection } from "@/components/Sections";
import { SiteFooter, SiteNav, StatusBar, StatusPill } from "@/components/site";
import { usePageTitle } from "@/lib/hooks";
import { trpc } from "@/lib/trpc";

export default function Home() {
  const { data, isLoading } = trpc.portfolio.home.useQuery();
  usePageTitle(brand.seo.title);

  // Arriving from another page with /#section: scroll once the content exists.
  useEffect(() => {
    if (!data) return;
    const id = window.location.hash.slice(1);
    if (!id) return;
    const t = window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: "start" }), 60);
    return () => window.clearTimeout(t);
  }, [data]);

  const projects = data?.projects ?? [];
  const status = (data?.profile?.status ?? "open") as StatusKey;
  const cvUrl = data?.profile?.cvUrl ?? brand.cv.defaultUrl;
  const cvFileName = data?.profile?.cvFileName ?? brand.cv.defaultFileName;

  return (
    <div className="forest grain min-h-screen overflow-x-clip">
      <SiteNav />
      <StatusBar status={status} />
      <main>
        {isLoading ? (
          <div className="hero" aria-busy="true" />
        ) : (
          <Hero projects={projects} status={status} cvUrl={cvUrl} cvFileName={cvFileName} />
        )}
        {data?.profile?.statusNote ? (
          <div className="container-x mt-4 lg:mt-10">
            <p className="glass-soft flex flex-col items-start gap-3 px-5 py-4 text-[1.05rem] sm:flex-row sm:items-center sm:gap-5 md:px-7 md:py-5">
              <StatusPill status={status} className="shrink-0" />
              <span>{data.profile.statusNote}</span>
            </p>
          </div>
        ) : null}
        {projects.length ? <ProjectsSection projects={projects} /> : null}
        <CredentialsSection />
        <WritingSection />
        <AboutSection cvUrl={cvUrl} cvFileName={cvFileName} cvUpdatedAt={data?.profile?.cvUpdatedAt ?? null} />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  );
}
