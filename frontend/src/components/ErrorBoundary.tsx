import { Component, type ErrorInfo, type ReactNode } from 'react';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';
import { Button } from './ui/Button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/Card';

type ErrorBoundaryProps = {
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
  errorMessage: string;
};

/**
 * Route-wide error boundary rendering a calm Mindmint recovery view with reload & home actions.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error('Mindmint ErrorBoundary caught an error:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleReturnHome = () => {
    this.setState({ hasError: false, errorMessage: '' });
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-warm-parchment px-4 py-16 flex items-center justify-center">
          <Card variant="surface" padding="lg" className="max-w-lg w-full">
            <CardHeader divided>
              <div className="mb-2 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-muted-burgundy/10 text-muted-burgundy">
                <AlertTriangle className="h-5 w-5" aria-hidden="true" />
              </div>
              <CardTitle className="text-2xl text-deep-library-green">
                Reading Room Interrupted
              </CardTitle>
              <CardDescription className="text-ink-charcoal-muted">
                Something unexpected happened while preparing this page. Your study progress
                remains safe.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="rounded-lg border border-muted-burgundy/25 bg-[#FBF3F4] px-3.5 py-2.5 font-mono text-xs text-muted-burgundy">
                {this.state.errorMessage}
              </div>
            </CardContent>

            <CardFooter divided className="justify-end">
              <Button
                variant="outline"
                leftIcon={<Home className="h-4 w-4" />}
                onClick={this.handleReturnHome}
              >
                Return Home
              </Button>
              <Button
                variant="primary"
                leftIcon={<RotateCcw className="h-4 w-4" />}
                onClick={this.handleReload}
              >
                Reload Page
              </Button>
            </CardFooter>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}
