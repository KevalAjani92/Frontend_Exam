import {
  Calendar1,
  LayoutDashboard,
  Users,
  Calendar,
  FileText,
  FileBarChart,
  ClipboardList,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menuConfig = [
  {
    id: "dashboard",
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/patient",
  },
  {
    id: "book-appointment",
    title: "Book Appointment",
    icon: Calendar,
    path: "/patient/book",
  },
  {
    id: "appointments",
    title: "My Appointments",
    icon: Calendar,
    path: "/patient/appointments",
  },
  {
    id: "prescriptions",
    title: "Prescriptions",
    icon: ClipboardList,
    path: "/patient/prescriptions",
  },
  {
    id: "reports",
    title: "Reports",
    icon: FileBarChart,
    path: "/patient/reports",
  },
];
export default function PatientSidebar() {
  return (
    <div
      className="text-white vh-100 d-flex flex-column shadow-lg sticky-top"
      style={{ width: "260px", backgroundColor: "#1f2937" }}
    >
      <div className="px-4 py-4 mb-2">
        <h6
          className="text-uppercase fw-bold mb-0"
          style={{ letterSpacing: "1px", color: "#9ca3af" }}
        >
          Hospital OPD
        </h6>
      </div>
      <div className="px-4 mb-2">
        <div
          style={{
            height: "1px",
            backgroundColor: "#e5e7eb",
          }}
        ></div>
      </div>

      <div className="nav flex-column px-3 gap-2 overflow-auto">
        {menuConfig.map((menu) => {
          const Icon = menu.icon;
          return (
            <NavLink
              key={menu.id}
              to={menu.path}
              end={menu.path === "/patient"}
              className={({ isActive }) =>
                `d-flex align-items-center gap-2 p-2 rounded text-decoration-none transition ${
                  isActive ? "active-link" : "inactive-link"
                }`
              }
            >
              <Icon size={18} />
              <span className="fw-medium">{menu.title}</span>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}
