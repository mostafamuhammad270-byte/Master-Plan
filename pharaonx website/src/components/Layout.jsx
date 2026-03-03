import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col w-full bg-black text-white selection:bg-red-600/30">
      <Navbar />
      <main className="flex-grow w-full relative">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
