import React from "react";
import Header from "../components/Header";
import { Outlet } from "react-router";
import LeftAside from "../components/SidebarLayout/LeftAside";
import RightAside from "../components/SidebarLayout/rightAside";

const HomeLayout = () => {
  return (
    <div>
      <Header />
      <main className="w-11/12 mx-auto grid grid-cols-12 ">
        <aside className="col-span-3">
          <LeftAside />
        </aside>
        <section className="col-span-6">
          <Outlet />
        </section>
        <aside className="col-span-3">
          <RightAside />
        </aside>
      </main>
    </div>
  );
};

export default HomeLayout;
