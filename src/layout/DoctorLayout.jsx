import React from "react";
import Header from "../components/Header";
import { Outlet } from "react-router-dom";
import DoctorSidebar from "../components/doctor/DoctorSidebar";

export default function DoctorLayout() {
  return (
    <div className="d-flex bg-light min-vh-100">
      <DoctorSidebar />
      <div className="flex-grow-1 d-flex flex-column">
        <Header />
        <main className="p-4 p-md-5">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
