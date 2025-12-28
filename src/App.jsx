import "@fortawesome/fontawesome-free/css/all.min.css";
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";

import MealsCards from "./components/MealsCards/MealsCards";
import Layout from "./components/Layout/Layout";
import Layout2 from "./components/Layout2/Layout2";
import NotFound from "./components/NotFound/NotFound";
import MealDetails from "./components/MealDetails/MealDetails";
const routers = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      {
        path: "",
        element: <Layout2 />,
        children: [
          { index: true, element: <Navigate to={"category/beef"} /> },
          { path: "category/:name", element: <MealsCards /> },
          { path: "category/*", element: <NotFound /> },
        ],
      },
      { path: "mealdetails/:id", element: <MealDetails /> },
    ],
  },
  { path: "*", element: <NotFound /> },
]);
function App() {
  return (
    <>
      <RouterProvider router={routers} />
    </>
  );
}

export default App;
