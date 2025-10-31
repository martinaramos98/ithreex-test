import { createBrowserRouter } from "react-router";
import { MainLayout } from "../pages/Layout";
import { Home } from "../pages/Home";
import { DetailPage } from "../pages/Detail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      {
        index: true,
        Component: Home
      },
      {
        path: "employees/:id",
        Component: DetailPage
      }
    ]
  }
])