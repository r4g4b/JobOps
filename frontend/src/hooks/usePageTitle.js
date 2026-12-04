import { useEffect } from "react";

export function usePageTitle(title) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title ? `${title} | JobOps` : "JobOps | Track your job search";

    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}
