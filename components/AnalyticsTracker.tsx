"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/gtag";

export function AnalyticsTracker() {
  const pathname = usePathname();
  const lastTrackedPath = useRef<string | null>(null);

  useEffect(() => {
    // Avoid double counting same path in rapid succession
    if (lastTrackedPath.current === pathname) return;
    lastTrackedPath.current = pathname;

    // Skip admin panel visits from distorting public visitor analytics
    if (pathname.startsWith("/admin")) return;

    // Emit GA4 content view events for detail routes
    if (pathname.startsWith("/case-studies/")) {
      const slug = pathname.replace("/case-studies/", "");
      if (slug) trackEvent("case_study_view", { content_type: "case_study", content_name: slug });
    } else if (pathname.startsWith("/portfolio/")) {
      const slug = pathname.replace("/portfolio/", "");
      if (slug) trackEvent("portfolio_project_view", { content_type: "portfolio_project", project_name: slug });
    } else if (pathname.startsWith("/insights/")) {
      const slug = pathname.replace("/insights/", "");
      if (slug) trackEvent("insight_article_view", { content_type: "insight_article", content_name: slug });
    }

    try {
      const visitorKey = "dk_portfolio_visitor";
      const hasVisitedBefore = localStorage.getItem(visitorKey);
      const isNewVisitor = !hasVisitedBefore;

      if (isNewVisitor) {
        localStorage.setItem(visitorKey, `v-${Date.now()}`);
      }

      const isMobile = window.innerWidth < 768;
      const device = isMobile ? "Mobile" : "Desktop";
      const referrer = document.referrer || "";

      fetch("/api/analytics/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path: pathname,
          referrer,
          device,
          isNewVisitor,
        }),
      }).catch(() => {
        // Silent fail so user experience is never affected
      });
    } catch {
      // Ignore client storage errors in incognito or blocked environments
    }
  }, [pathname]);

  return null;
}
