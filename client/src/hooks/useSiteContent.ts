import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  DEFAULT_CONTENT,
  mergeContent,
  type SiteContent,
} from "@/lib/content";

export const SiteContentContext = createContext<SiteContent>(DEFAULT_CONTENT);

export function useSiteContent(): SiteContent {
  return useContext(SiteContentContext);
}

/**
 * Loads content from Supabase (site_content row id=1) and merges over defaults.
 * Silently falls back to defaults if Supabase isn't configured, the table doesn't
 * exist, or the network is down. The site never depends on this working.
 */
export function useLoadedSiteContent(): SiteContent {
  const [content, setContent] = useState<SiteContent>(DEFAULT_CONTENT);

  useEffect(() => {
    if (!supabase) return;
    let cancelled = false;
    (async () => {
      try {
        const { data, error } = await supabase
          .from("site_content")
          .select("content")
          .eq("id", 1)
          .maybeSingle();
        if (cancelled) return;
        if (error) return; // tabela pode ainda não existir — silencia
        if (data?.content) {
          setContent(mergeContent(DEFAULT_CONTENT, data.content));
        }
      } catch {
        /* ignore — fallback to defaults */
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return content;
}
