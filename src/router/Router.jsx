import { createBrowserRouter } from "react-router";
import RootLay from "../Layouts/RootLay";
import Home from "../pages/Home/home/home";
import AuthLay from "../Layouts/AuthLay";
import Login from "../pages/Auth/Login/Login";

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
  {
        path: "/",
        Component: AuthLay,
        children:[
          {
            path: "login",
            Component: Login
          }
        ]
      }
]);