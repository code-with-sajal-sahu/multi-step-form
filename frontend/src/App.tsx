import Routes from "@/routes/Routes";
import ErrorBoundary from "@/components/ErrorBoundary";
import "@/App.css";

function App() {
  return (
    <main className="app">
      <ErrorBoundary>
        <Routes />
      </ErrorBoundary>
    </main>
  );
}

export default App;
