import React from "react";
import Style from "./Layout.module.css";
import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

function Layout() {
  return (
    <>
      <div className="w-64 ">
        <Navbar />
      </div>

      <div className=" sm:ml-64 min-h-screen px-10">
        <div className="content">
          <Outlet />
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Layout;
