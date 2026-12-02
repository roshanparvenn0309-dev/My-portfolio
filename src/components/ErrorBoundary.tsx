import {Component, type ErrorInfo, type ReactNode} from 'react';
import {AlertTriangle, RefreshCw} from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): State {
    let readableMessage = error.message || 'An unexpected error occurred.';
    try {
      const parsed = JSON.parse(readableMessage) as {error?: string; operationType?: string};
      if (parsed?.error) {
        readableMessage = parsed.error;
      }
    } catch {
      // Non-JSON error message
    }
    return {
      hasError: true,
      errorMessage: readableMessage,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#172337] text-[#F5F7FA] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl border border-[#40536B] bg-[#22334B] p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-300">
              <AlertTriangle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <h1 className="font-display text-lg font-bold text-[#F5F7FA]">
                Something went wrong
              </h1>
            </div>
            <p className="text-sm text-[#AAB7C8] leading-relaxed">{this.state.errorMessage}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8BA7C9] to-[#A6BED8] px-4 py-2.5 text-xs font-semibold text-[#172337]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Reload Portfolio</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
