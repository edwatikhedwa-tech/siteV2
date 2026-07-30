import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const [key, setKey] = useState(pathname);
  useEffect(() => { setKey(pathname); window.scrollTo(0, 0); }, [pathname]);
  return (
    <div key={key} className="page-enter">
      {children}
    </div>
  );
}
