import React from 'react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumbs: React.FC<{ items: BreadcrumbItem[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="flex items-center gap-gutter-xs font-label text-label-md flex-wrap">
    {items.map((item, index) => {
      const isLast = index === items.length - 1;
      return (
        <React.Fragment key={item.label}>
          {index > 0 && <span className="text-muted" aria-hidden="true">/</span>}
          {item.to && !isLast ? (
            <Link to={item.to} className="text-deep-library-green hover:underline">
              {item.label}
            </Link>
          ) : (
            <span className="text-ink-charcoal truncate max-w-[260px] sm:max-w-none">{item.label}</span>
          )}
        </React.Fragment>
      );
    })}
  </nav>
);
