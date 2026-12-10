import { isRouteErrorResponse, useRouteError } from "react-router-dom";

const RouteErrorPage = () => {
  const error = useRouteError();

  const isDevelopment = import.meta.env.DEV;

  const errorMessage =
    error instanceof Error
      ? error.message
      : isRouteErrorResponse(error)
        ? error.statusText || error.data?.message || "Route Error"
        : String(error);

  const errorStack =
    error instanceof Error ? error.stack : JSON.stringify(error, null, 2);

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
            An unexpected error occurred. You can try again or reload the page.
          </p>
        </div>

        {isDevelopment && (
          <div className="text-left space-y-3">
            <section className="rounded-md border border-red-200 bg-red-50 p-3">
              <h2 className="text-xs font-semibold text-red-700 mb-1">Error</h2>
              <p className="text-xs text-red-700 font-mono wrap-break-word">
                {errorMessage}
              </p>
            </section>

            <section className="rounded-md border border-gray-200 bg-gray-100 p-3">
              <h2 className="text-xs font-semibold text-gray-900 mb-1">
                Stack Trace
              </h2>
              <pre className="bg-gray-900 text-green-400 p-4 rounded text-xs overflow-auto max-h-40 whitespace-pre-wrap wrap-break-words">
                {errorStack || "Stack trace unavailable"}
              </pre>
            </section>

            <section className="rounded-md border border-gray-200 bg-gray-50 p-3">
              <h2 className="font-semibold mb-2">Error Details</h2>

              <pre className="bg-gray-900 text-blue-300 p-4 rounded overflow-x-auto whitespace-pre-wrap text-sm">
                {JSON.stringify(error, null, 2)}
              </pre>
            </section>
          </div>
        )}

        <div className="flex gap-3 justify-center">
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 text-sm font-medium rounded-md border border-gray-300 bg-white text-gray-900 hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Reload Page
          </button>
        </div>
      </div>
    </div>
  );
};

export default RouteErrorPage;
