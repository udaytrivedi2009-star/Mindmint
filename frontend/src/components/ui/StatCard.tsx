import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  helper?: string;
  variant?: 'default' | 'espresso' | 'burgundy' | 'gold-border';
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  helper,
  variant = 'default',
}) => {
  if (variant === 'espresso') {
    return (
      <div className="bg-espresso-brown text-on-espresso-brown border border-antique-brass-gold rounded-lg p-gutter-md md:p-gutter-lg tabular-nums">
        <span className="font-label text-label-sm text-antique-brass-gold uppercase block">
          {label}
        </span>
        <p className="font-headline text-headline-md md:text-headline-lg text-warm-parchment mt-1">
          {value}
        </p>
        {helper && <span className="font-body text-body-sm text-warm-parchment/75">{helper}</span>}
      </div>
    );
  }

  if (variant === 'burgundy') {
    return (
      <div className="bg-surface-container border border-muted-burgundy/60 rounded-lg p-gutter-md md:p-gutter-lg tabular-nums">
        <span className="font-label text-label-sm text-muted-burgundy uppercase block">
          {label}
        </span>
        <p className="font-headline text-headline-md md:text-headline-lg text-muted-burgundy mt-1">
          {value}
        </p>
        {helper && <span className="font-body text-body-sm text-muted">{helper}</span>}
      </div>
    );
  }

  return (
    <div
      className={`bg-surface-container rounded-lg p-gutter-md md:p-gutter-lg tabular-nums border ${
        variant === 'gold-border' ? 'border-antique-brass-gold/60' : 'border-outline-variant'
      }`}
    >
      <span className="font-label text-label-sm text-muted uppercase block">{label}</span>
      <p className="font-headline text-headline-md md:text-headline-lg text-deep-library-green mt-1">
        {value}
      </p>
      {helper && <span className="font-body text-body-sm text-deep-library-green">{helper}</span>}
    </div>
  );
};
