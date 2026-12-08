import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error caught by ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-brand-deepBlue text-white flex items-center justify-center p-6">
          <div className="bg-brand-navy border-4 border-white shadow-[8px_8px_0px_#C8102E] max-w-md w-full p-8 text-center space-y-4">
            <h1 className="font-headline text-2xl font-black uppercase">
              SOMETHING WENT WRONG
            </h1>
            <p className="font-body text-sm text-slate-300">
              An unexpected issue interrupted this view. Please reload the page to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-brand-red hover:bg-brand-crimsonBright text-white font-headline font-black text-xs tracking-widest uppercase px-8 sm:px-12 lg:px-16 py-3 border-2 border-white cursor-pointer"
            >
              RELOAD PAGE
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
