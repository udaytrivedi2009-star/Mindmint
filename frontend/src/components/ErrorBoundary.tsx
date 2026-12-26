import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BookOpen, RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'An unexpected interface error occurred.',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Mindmint UI boundary caught an error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-warm-parchment text-ink-charcoal flex items-center justify-center p-gutter-lg font-body">
          <div className="max-w-lg w-full bg-surface-container border-2 border-antique-brass-gold rounded-lg p-gutter-xl shadow-lg text-center flex flex-col items-center gap-gutter-md">
            <div className="w-14 h-14 rounded-full bg-muted-burgundy text-on-muted-burgundy flex items-center justify-center border border-antique-brass-gold">
              <BookOpen className="w-6 h-6" aria-hidden="true" />
            </div>
            <span className="font-mono text-mono-sm text-muted-burgundy uppercase tracking-widest">
              Reading Room Interrupted
            </span>
            <h1 className="font-headline text-headline-md text-deep-library-green">
              Something went wrong while rendering this view
            </h1>
            <p className="font-body text-body-md text-muted">
              {this.state.message}
            </p>
            <div className="flex flex-wrap justify-center gap-gutter-sm pt-gutter-xs">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-antique-brass-gold text-on-antique-brass-gold font-label text-label-lg hover:opacity-90"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Reload Page</span>
              </button>
              <a
                href="/"
                className="inline-flex items-center px-gutter-lg py-gutter-sm min-h-[44px] rounded bg-deep-library-green text-on-deep-library-green font-label text-label-lg hover:bg-surface-dark"
              >
                Return Home
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
