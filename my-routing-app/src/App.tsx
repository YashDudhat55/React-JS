import {Outlet } from "react-router";
import Header from "./pages/Header";
import Footer from "./pages/footer";

export default function App() {
  return (<>
    <Header />
    <Outlet />
    <Footer />
  </>)
}