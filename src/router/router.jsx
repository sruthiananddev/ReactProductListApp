import { createBrowserRouter } from "react-router-dom";
import ProductsPage from "../pages/productpage";

var router = createBrowserRouter([
  {
    path: "/",
    element: <ProductsPage />,
  },
]);

export default router;
