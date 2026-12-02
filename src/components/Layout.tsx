import type { ReactNode } from 'react';
import { NAV_ROUTES } from '../data/routes';
import { DATA_AS_OF_LABEL } from '../data/sources';
import type { RouteId } from '../data/types';

interface LayoutProps {
  activeRoute: RouteId;
  onNavigate: (route: RouteId) => void;
  children: ReactNode;
}

export function Layout({ activeRoute, onNavigate, children }: LayoutProps) {
  return (
    <div className="app-shell">
      <header className="masthead">
        <div>
          <div className="masthead-title">
            Chemicals, Waste and Pollution Ethics Tracker
          </div>
          <div className="masthead-subtitle">
            Working companion to Professional Ethics capstone under the 2025 ISP-CWP framework
          </div>
        </div>
        <div className="data-as-of-stamp" aria-label="Data currency">
          {DATA_AS_OF_LABEL}
        </div>
      </header>

      <div className="grid-layout">
        <nav className="side-nav" aria-label="Dashboard sections">
          <div className="side-nav-heading">Sections</div>
          <ul className="nav-list">
            {NAV_ROUTES.map((route) => {
              const isCurrent = activeRoute === route.id;
              return (
                <li key={route.id}>
                  <a
                    href={`#/${route.id}`}
                    className="nav-link"
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(route.id);
                    }}
                  >
                    <span>
                      <span className="nav-num">{route.num}</span>
                      {route.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}
