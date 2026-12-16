import { seedProfile, seedProjects } from "../../../server/seed";
import type { StatusKey } from "@shared/brand.config";
import type { PublicProject } from "@/lib/types";
import { assetUrl } from "@/lib/paths";

/** Build-time snapshot of the curated portfolio data; no database/API is required on Pages. */
export const staticProfile = {
  status: seedProfile.status as StatusKey,
  statusNote: seedProfile.statusNote,
  cvUrl: assetUrl(seedProfile.cvUrl),
  cvFileName: seedProfile.cvFileName,
  cvUpdatedAt: null as string | null,
};

export const staticProjects: PublicProject[] = seedProjects.map((project, index) => ({
  ...project,
  id: index + 1,
  coverImage: assetUrl(project.coverImage),
  process: (project.process ?? []).map(step => ({ ...step, image: assetUrl(step.image) })),
})) as PublicProject[];

export function getStaticProject(slug: string) {
  const index = staticProjects.findIndex(project => project.slug === slug);
  if (index < 0) return null;
  const project = staticProjects[index];
  const next = staticProjects.length > 1 ? staticProjects[(index + 1) % staticProjects.length] : null;
  return {
    project,
    next: next ? { slug: next.slug, title: next.title, coverImage: next.coverImage, summary: next.summary } : null,
    cvUrl: staticProfile.cvUrl,
    cvFileName: staticProfile.cvFileName,
    status: staticProfile.status,
  };
}
