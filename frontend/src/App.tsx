import { Toaster } from "sonner";
import Routes from "@/routes/Routes";
import ErrorBoundary from "@/components/ErrorBoundary";
import "@/App.css";

function App() {
  return (
    <main className="app">
      <ErrorBoundary>
        <Routes />
      </ErrorBoundary>
      <Toaster
        duration={5000}
        position="bottom-right"
        theme="light"
        closeButton
        richColors
      />
    </main>
  );
}

export default App;
