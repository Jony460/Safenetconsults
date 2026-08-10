import { useEffect, useState } from 'react';

export type RouteState = { path: string };

function getPath() {
  const hash = window.location.hash.replace(/^#/, '');
  return hash || '/';
}

export function useRoute(): RouteState {
  const [path, setPath] = useState<string>(getPath());

  useEffect(() => {
    const onChange = () => {
      setPath(getPath());
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return { path };
}

export function navigate(to: string) {
  const target = to.startsWith('/') ? to : `/${to}`;
  if (getPath() === target) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = target;
}
