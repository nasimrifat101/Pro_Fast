import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLay from "../Layouts/RootLay";
import Home from "../pages/Home/home/home";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLay,
    children: [
      {
       index: true,
       Component: Home
      },
    ],
  },
]);