import {RegisterPage, LoginPage, NotFoundPage} from './pages'

import { createBrowserRouter } from "react-router-dom";
import { HomePage } from "./pages/home.page";
import MainLayout from "./components/layouts/main.layout";

export const routes = createBrowserRouter([
  { path: "*", element: <NotFoundPage /> },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <RegisterPage />,
  },

  { element: <MainLayout />, children: [{ path: "/", element: <HomePage /> }] }, // Default route
]);
