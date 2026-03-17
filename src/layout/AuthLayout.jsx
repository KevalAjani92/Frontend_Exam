import { Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className=" max-w-md rounded bg-white p-6 shadow w-full">
        <Outlet />
      </div>
    </div>
  );
}
