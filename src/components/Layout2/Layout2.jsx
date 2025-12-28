import React from "react";
import Style from "./Layout2.module.css";
import Category from "../Category/Category";
import { Outlet } from "react-router-dom";

function Layout2() {
  return (
    <>
      <div className="py-9 ">
        <div className="border-b  border-b-gray-400/30 pb-4">
          <Category />
        </div>
        <div className="min-h-screen  mt-5">
          <div className="container mx-auto">
            <Outlet />
          </div>
        </div>
      </div>
    </>
  );
}

export default Layout2;
