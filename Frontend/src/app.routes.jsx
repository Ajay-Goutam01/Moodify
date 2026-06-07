import { createBrowserRouter } from "react-router";
import Register from "./features/auth/pages/Register";
import Login from "./features/auth/pages/Login";
import Home from "./features/auth/pages/Home";
import FaceExpression from "./features/Expression/pages/FaceExpression";
import ProtectedRoute from "./features/Expression/pages/protectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/expression",
    element: (
      <ProtectedRoute>
        <FaceExpression />
      </ProtectedRoute>
    ),
  },
]);
