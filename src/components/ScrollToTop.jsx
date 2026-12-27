import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// On a route change, jump to the top of the page. If the new URL has a hash
// (for example "/#work"), scroll to that section instead, so "Back to projects"
// lands where you'd expect.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
