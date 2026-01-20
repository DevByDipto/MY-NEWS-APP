import { createBrowserRouter } from "react-router";
import home from "../pages/home/home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: home
  },
]);