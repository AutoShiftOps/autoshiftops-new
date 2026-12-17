import { useCallback, useEffect, useState } from "react";
import { useLocation } from "wouter";
import { decimalsOf, formatMetric, parseMetric, barWidths, type Result } from "./metrics";
import { homeSectionUrl } from "./paths";

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/**
 * Steps a result from its "before" value to its "after" value (like an odometer),
 * restarting whenever `runKey` changes. Returns the text to show and the bar width.
 */
export function useMetricRun(result: Result | undefined, runKey: string, delay: number, active = true) {
  const STEPS = 6;
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!result || !active) return;
    if (prefersReducedMotion()) {
      setStep(STEPS);
      return;
    }
    setStep(0);
    let i = 0;
    let interval: number | undefined;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        i += 1;
        setStep(i);
        if (i >= STEPS && interval) window.clearInterval(interval);
      }, 800 / STEPS);
    }, delay);
    return () => {
      window.clearTimeout(start);
      if (interval) window.clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runKey, active]);

  if (!result) return { text: "", width: 100, done: false };
  const b = parseMetric(result.before);
  const a = parseMetric(result.after);
  const decimals = Math.max(decimalsOf(result.before), decimalsOf(result.after));
  const grouped = /,/.test(result.before + result.after);
  const value = b + (a - b) * (step / STEPS);
  const text = step >= STEPS ? result.after : step === 0 ? result.before : formatMetric(value, decimals, grouped);
  const widths = barWidths(result);
  return { text, width: step === 0 ? widths.before : widths.after, done: step >= STEPS };
}

/** True once the element has scrolled into view. Works for elements that mount after data loads. */
export function useInView<T extends Element>(options?: IntersectionObserverInit) {
  const [el, setEl] = useState<T | null>(null);
  const [inView, setInView] = useState(false);
  const ref = useCallback((node: T | null) => setEl(node), []);
  useEffect(() => {
    if (!el || inView) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      entries => {
        if (entries.some(e => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08, ...options },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [el, inView]);
  return { ref, inView };
}
/** Scroll to a section on the home page, navigating there first when needed. */
export function useSectionNav() {
  const [location] = useLocation();
  return (id: string) => {
    if (location === "/") {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
        history.replaceState(null, "", homeSectionUrl(id));
        return;
      }
    }
    window.location.href = homeSectionUrl(id);
  };
}

export function usePageTitle(title: string | null | undefined) {
  useEffect(() => {
    if (title) document.title = title;
  }, [title]);
}

export type PageMetadata = {
  title: string;
  description: string;
  canonical: string | null;
  image: string;
  imageAlt: string;
  type?: "website" | "article";
  noindex?: boolean;
};

export function usePageMetadata(metadata: PageMetadata | null | undefined) {
  const title = metadata?.title;
  const description = metadata?.description;
  const canonical = metadata?.canonical;
  const image = metadata?.image;
  const imageAlt = metadata?.imageAlt;
  const type = metadata?.type;
  const noindex = metadata?.noindex;

  useEffect(() => {
    if (!title || !description) return;
    document.title = title;

    const setMeta = (attribute: "name" | "property", key: string, content: string | null | undefined) => {
      const selector = `meta[${attribute}="${key}"]`;
      let tag = document.head.querySelector<HTMLMetaElement>(selector);
      if (!content) {
        tag?.remove();
        return;
      }
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
      }
      tag.content = content;
    };

    setMeta("name", "description", description);
    setMeta("property", "og:type", type ?? "website");
    setMeta("property", "og:url", canonical);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:site_name", "AutoShiftOps");
    setMeta("property", "og:image", image);
    setMeta("property", "og:image:alt", imageAlt ?? title);
    setMeta("name", "twitter:card", image?.toLowerCase().endsWith(".webp") ? "summary_large_image" : "summary");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);
    setMeta("name", "twitter:image:alt", imageAlt ?? title);
    setMeta("property", "og:image:type", image?.toLowerCase().endsWith(".webp") ? "image/webp" : "image/png");

    const canonicalTag = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      if (canonicalTag) canonicalTag.href = canonical;
      else {
        const link = document.createElement("link");
        link.rel = "canonical";
        link.href = canonical;
        document.head.appendChild(link);
      }
    } else {
      canonicalTag?.remove();
    }

    if (image?.toLowerCase().endsWith(".webp")) {
      setMeta("property", "og:image:width", null);
      setMeta("property", "og:image:height", null);
    }
    setMeta("name", "robots", noindex ? "noindex, nofollow" : null);
  }, [title, description, canonical, image, imageAlt, type, noindex]);
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result ?? "");
      resolve(result.includes(",") ? result.slice(result.indexOf(",") + 1) : result);
    };
    reader.onerror = () => reject(reader.error ?? new Error("Could not read the file"));
    reader.readAsDataURL(file);
  });
}
