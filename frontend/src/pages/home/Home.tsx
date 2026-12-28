import { useEffect, useState } from "react";
import { checkServerHealth } from "@/services/health.service";
import axios from "axios";

interface ServerStatus {
  success: boolean;
  message: string;
}

const Home = () => {
  const [serverStatus, setServerStatus] = useState<ServerStatus | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const fetchServerStatus = async () => {
      try {
        const response = await checkServerHealth(controller.signal);

        setServerStatus(response);
      } catch (error) {
        if (axios.isCancel(error)) return;

        console.error(error);

        setError("Unable to connect with backend");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchServerStatus();
    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold text-slate-800">Multi-Step Form</h1>

        <p className="mt-2 text-slate-500">MERN Stack Project</p>

        <div className="mt-8 p-4 rounded-lg bg-slate-50">
          <h2 className="font-semibold text-slate-700">
            Backend Connection Status
          </h2>

          {loading && (
            <p className="mt-3 text-blue-600">Connecting to backend...</p>
          )}

          {error && <p className="mt-3 text-red-600">{error}</p>}

          {serverStatus && (
            <div className="mt-3">
              <p className="text-green-600 font-medium">
                {serverStatus.success ? "Connected" : "Failed"}
              </p>

              <p className="text-sm text-slate-600 mt-1">
                {serverStatus.message}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
