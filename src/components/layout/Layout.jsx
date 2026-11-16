import { Outlet } from "react-router-dom";
import Header from "../Header";
import Footer from "../Footer";
import Navbar from "../Navbar";
import { useEffect, useState } from "react";

function Layout() {
  const [scroll, setScroll] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScroll(window.scrollY > 20);

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div>
      <div className="relative">
        <Header />
        <div
          className={`z-50 ${scroll ? "fixed top-0 " : "absolute top-[20px]"} w-full bg-white`}
        >
          <Navbar />
        </div>
      </div>

      <Outlet />
      <Footer />
    </div>
  );
}

export default Layout;