import { useQuery } from "@tanstack/react-query";
import { checkServerHealth } from "@/services/health.service";
import { Link } from "react-router-dom";

const Home = () => {
  const {
    data: serverStatus,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["server-health"],
    queryFn: ({ signal }) => checkServerHealth(signal),
  });

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-2xl font-bold text-slate-800">Multi-Step Form</h1>

        <p className="mt-2 text-slate-500">MERN Stack Project</p>

        <div className="mt-8 p-4 rounded-lg bg-slate-50">
          <h2 className="font-semibold text-slate-700">
            Backend Connection Status
          </h2>

          {isLoading && (
            <p className="mt-3 text-blue-600">Connecting to backend...</p>
          )}

          {isError && (
            <p className="mt-3 text-red-600">
              {error.message || "Unable to connect with backend"}
            </p>
          )}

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

          <div className="flex flex-col gap-4">
            <Link to="/employees" className="bg-blue-50 cursor-pointer text-blue-500 hover:text-blue-700 border rounded p-2 ">
              Employees List (State Based Filtering)
            </Link>
            <Link to="/employees-query-based" className="bg-blue-50 cursor-pointer text-blue-500 hover:text-blue-700 border rounded p-2">
              Employees List (Query Based Filtering)
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
