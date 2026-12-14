import { useEffect } from "react";
import { site } from "../data/content";

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} — ${site.name}` : `${site.name} — ${site.role}`;
  }, [title]);
}
