import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { PublicLayout } from '../layouts/PublicLayout';

export const NotFoundPage: React.FC = () => (
  <PublicLayout>
    <div className="max-w-2xl mx-auto px-gutter-lg py-section text-center flex flex-col items-center gap-gutter-lg">
      <div className="w-16 h-16 rounded-full bg-espresso-brown text-antique-brass-gold flex items-center justify-center border-2 border-antique-brass-gold">
        <BookOpen className="w-7 h-7" />
      </div>
      <span className="font-mono text-mono-sm text-muted-burgundy uppercase tracking-widest">
        Archive Error · 404
      </span>
      <h1 className="font-headline text-headline-lg text-deep-library-green">
        Volume Not Found in the Stacks
      </h1>
      <p className="font-body text-body-lg text-muted max-w-md">
        The requested Mindmint page or reading shelf path could not be located. Return to the main
        reading hall or browse the course catalogue.
      </p>
      <div className="flex flex-wrap justify-center gap-gutter-md">
        <Link
          to="/"
          className="px-gutter-lg py-gutter-sm min-h-[44px] inline-flex items-center rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg"
        >
          Return Home
        </Link>
        <Link
          to="/student/dashboard"
          className="px-gutter-lg py-gutter-sm min-h-[44px] inline-flex items-center rounded bg-deep-library-green text-on-deep-library-green font-label text-label-lg"
        >
          Student Dashboard
        </Link>
      </div>
    </div>
  </PublicLayout>
);
