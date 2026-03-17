import React from "react";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";
import ReceptionistSidebar from "../components/receptionist/ReceptionistSidebar";

export default function ReceptionistLayout() {
  return (
    <div className="d-flex bg-light min-vh-100">
      <ReceptionistSidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Header />
        <main className="p-4 p-md-5">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
