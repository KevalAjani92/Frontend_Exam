import { HospitalIcon } from "lucide-react";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/login");
  };
  return (
    <nav
      className="navbar navbar-expand-lg px-4 py-3 shadow-sm sticky-top"
      style={{ backgroundColor: "#16a34a" }}
    >
      <div className="navbar-brand d-flex align-items-center gap-2 text-white fw-bold fs-5">
        <HospitalIcon size={22} />
        <span>Clinic Queue | </span>
        <span className="opacity-75">
          {user?.clinicName || "Guest Clinic"} |{" "}
        </span>

        <span className="badge bg-light text-success px-3 py-2 rounded-pill">
          {user?.role || "Guest"}
        </span>
      </div>

      <div className="ms-auto d-flex align-items-center gap-3">
        {!user ? (
          <Link
            to={"/login"}
            className="btn btn-light px-4 fw-medium rounded-3"
          >
            Login
          </Link>
        ) : (
          <button
            onClick={handleLogout}
            className="btn btn-dark px-4 fw-medium rounded-3"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
