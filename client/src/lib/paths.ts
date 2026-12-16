export function assetUrl(path: string): string {
  if (!path || /^(?:https?:|data:|mailto:|#)/i.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}

export function homeSectionUrl(section?: string): string {
  return `${import.meta.env.BASE_URL}${section ? `#${section}` : ""}`;
}
