import RootLayout from "./layout/RootLayout";
import AuthLayout from "./layout/AuthLayout";
import Dashboard from "./pages/Dashboard";
import SignUp from "./pages/Register/SignUp";
import Login from "./pages/Register/Login";
import Home from "./pages/GetStarted";

import { createBrowserRouter, Navigate } from "react-router-dom";
import NotFound from "./pages/NotFound";
import GetStarted from "./pages/GetStarted";
const App = createBrowserRouter([
  { path: "/", element: <Navigate to="/auth" replace/> },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        index : true,
        element: <Login />,
      },
        {
        path : "getstarted",
        element : <GetStarted/>
      },
      {
        path: "learner",
        element: <SignUp />,
      },
    ],
  },
  {
    path: "/dashboard",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
export default App;
