import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Loader from "@/components/Loader";
import RouteErrorPage from "@/components/RouteErrorPage";

const Home = lazy(() => import("@/pages/home/Home"));
const EmployeesList = lazy(() => import("@/pages/employees/EmployeesList"));
const EmployeeForm = lazy(() => import("@/pages/employees/EmployeeForm"));
const EmployeeView = lazy(() => import("@/pages/employees/EmployeeView"));
const FieldPlayground = lazy(
  () => import("@/pages/fieldPlayground/FieldPlayground"),
);
const routes = createBrowserRouter([
  {
    path: "/",
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "/employees", element: <EmployeesList /> },
      { path: "/employees/new", element: <EmployeeForm /> },
      { path: "/employees/:id", element: <EmployeeView /> },
      { path: "/field-playground", element: <FieldPlayground /> },
    ],
  },
]);

const Routes = () => {
  return (
    <Suspense fallback={<Loader />}>
      <RouterProvider router={routes} />
    </Suspense>
  );
};

export default Routes;
