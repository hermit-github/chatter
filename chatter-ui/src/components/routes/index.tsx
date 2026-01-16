import { createBrowserRouter } from "react-router-dom";
import NotFound from "../common/NotFound";
import Login from "../auth/Login";
import Signup from "../auth/Signup";

const routes = [
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export const router = createBrowserRouter(routes);
