import { createBrowserRouter } from "react-router-dom";

import Layout from "../layouts/Layout";
import Dashboard from "../pages/Dashboard";
import CoinDetails from "../pages/CoinDetails";
import NotFound from "../pages/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },

      {
        path: "coin/:id",
        element: <CoinDetails />,
      },

      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);

export default router;