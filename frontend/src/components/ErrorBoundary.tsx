import { Component, type ErrorInfo } from "react";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  componentStack: string | null;
}

class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null, componentStack: null };

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    this.setState({ componentStack: info.componentStack ?? null });
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null, componentStack: null });
  };

  render() {
    if (!this.state.hasError) return this.props.children;
    if (this.props.fallback) return this.props.fallback;

    const { error, componentStack } = this.state;
    const isDev = import.meta.env.DEV;

    return (
      <div className="min-h-screen flex items-center justify-center bg-white px-4 py-10 text-gray-900">
        <div className="text-center space-y-5 w-full max-w-2xl">
          <div className="flex justify-center">
            <div className="rounded-full bg-red-100 p-5">
              <svg
                className="h-10 w-10 text-red-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                />
              </svg>
            </div>
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl font-semibold text-gray-900">
              Something went wrong
            </h1>
            <p className="text-sm text-gray-600">
              An unexpected error occurred. You can try again or reload the
              page.
            </p>
          </div>

          {isDev && error && (
            <div className="text-left space-y-3">
              <div className="rounded-md border border-red-200 bg-red-50 p-3">
                <p className="text-xs font-semibold text-red-700 mb-1">Error</p>
                <p className="text-xs text-red-700 font-mono wrap-break-word">
                  {error.message}
                </p>
              </div>

              {error.stack && (
                <div className="rounded-md border border-gray-200 bg-gray-100 p-3">
                  <p className="text-xs font-semibold text-gray-900 mb-1">
                    Stack Trace
                  </p>
                  <pre className="text-xs text-gray-600 overflow-auto max-h-40 whitespace-pre-wrap wrap-break-words">
                    {error.stack}
                  </pre>
                </div>
              )}

              {componentStack && (
                <div className="rounded-md border border-gray-200 bg-gray-100 p-3">
                  <p className="text-xs font-semibold text-gray-900 mb-1">
                    Component Tree
                  </p>
                  <pre className="text-xs text-gray-600 overflow-auto max-h-40 whitespace-pre-wrap wrap-break-words">
                    {componentStack.trim()}
                  </pre>
                </div>
              )}
            </div>
          )}

          <div className="flex gap-3 justify-center">
            <button
              onClick={this.handleReset}
              className="px-4 py-2 text-sm font-medium rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              Try Again
            </button>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-sm font-medium rounded-md border border-gray-300 bg-white text-gray-900 hover:bg-gray-100 transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default ErrorBoundary;
