import Homepage from '../pages/Homepage';
import Addpage from '../pages/Addpage';
import Viewpage from '../pages/Viewpage';
import { createBrowserRouter } from 'react-router';
import App from '../App';
import Updatepage from '../pages/Updatepage';
import DetailsPage from '../pages/Detailspage';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: Homepage,
      },
      {
        path: "add",
        Component: Addpage,
      },
      {
        path: "view",
        Component: Viewpage,
      },
      {
        path: "update",
        children: [
          {
            path: ":id",
            Component: Updatepage
          }
        ]
      },
      {
        path: "details/:id",
        Component: DetailsPage,
      },

    ]
  },
]);
