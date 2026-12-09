import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Homepage from './pages/Homepage.tsx'
import Aboutpage from './pages/Aboutpage.tsx'
import ContactPage from './pages/ContactPage.tsx'
import CoursesPage from './pages/CoursesPage.tsx'
import ErrorPage from './pages/ErrorPage.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: Homepage
      },
      {
        path: "/about",
        Component: Aboutpage,
      },
      {
        path: "/contact",
        Component: ContactPage,
      },
      {
        path:"/courses",
        Component: CoursesPage,
      },
      {
        path: "*",
        Component: ErrorPage,
      }
    ]

  }
])



createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />,
)

