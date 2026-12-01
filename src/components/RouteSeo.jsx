import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE, BASE, routeMeta } from '../routeMeta';

const setMeta = (selector, attr, value) => {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
};

const RouteSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = routeMeta[pathname] || {
      title: `Page not found — ${SITE}`,
      description: routeMeta['/'].description,
    };
    const url = `${BASE}${pathname === '/' ? '/' : pathname}`;

    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
  }, [pathname]);

  return null;
};

export default RouteSeo;
