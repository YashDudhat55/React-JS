import { Outlet, useNavigate } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { useEffect } from "react";

export default function App() {
  const navigate = useNavigate();

    useEffect(() => {
      navigate("/", {replace: true});
    },[navigate])
  return (
    <>
      <Header />

      <Outlet />

      <Footer />
    </>
  );
}