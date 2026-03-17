import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { AuthProvider } from "./context/AuthContext";
import AuthLayout from "./layout/AuthLayout";
import LoginPage from "./pages/auth/LoginPage";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminLayout from "./layout/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import Users from "./pages/admin/Users";
import UserForm from "./pages/admin/UserForm";
import { Toaster } from "sonner";
import PatientLayout from "./layout/PatientLayout";
import PatientDashboard from "./pages/patient/PatientDashboard";
import BookAppointmentForm from "./pages/patient/BookApoointmentForm";
import Appointments from "./pages/patient/Appointments";
import AppointmentDetail from "./pages/patient/AppointmentDetail";
import Prescriptions from "./pages/patient/Prescriptions";
import Reports from "./pages/patient/Reports";
import ReceptionistLayout from "./layout/ReceptionistLayout";
import ReceptionistDashboard from "./pages/receptionist/ReceptionistDashboard";
import QueueManage from "./pages/receptionist/QueueManage";
import TVDisplay from "./pages/receptionist/TVDisplay";
import DoctorLayout from "./layout/DoctorLayout";
import TodayQueue from "./pages/doctor/TodayQueue";
import AddPrescription from "./pages/doctor/AddPrescription";
import AddReport from "./pages/doctor/AddReport";
import Home from "./pages/Home";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";
import Unauthorized from "./pages/Unauthorized";

function App() {
  return (
    <>
      <BrowserRouter>
        <Toaster position="top-right" richColors />
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            {/*Auth Pages */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
            </Route>

            {/* Admin Pages */}
            <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="users" element={<Users />} />
                <Route path="users/add" element={<UserForm />} />
              </Route>
            </Route>

            {/* Patient Pages */}
            <Route element={<ProtectedRoute allowedRoles={["patient"]} />}>
              <Route path="/patient" element={<PatientLayout />}>
                <Route index element={<PatientDashboard />} />
                <Route path="book" element={<BookAppointmentForm />} />
                <Route path="appointments" element={<Appointments />} />
                <Route
                  path="appointments/:id"
                  element={<AppointmentDetail />}
                />
                <Route path="prescriptions" element={<Prescriptions />} />
                <Route path="reports" element={<Reports />} />
              </Route>
            </Route>

            {/* Receptionist Pages */}
            <Route element={<ProtectedRoute allowedRoles={["receptionist"]} />}>
              <Route path="/receptionist" element={<ReceptionistLayout />}>
                <Route index element={<ReceptionistDashboard />} />
                <Route path="queue" element={<QueueManage />} />
                <Route path="display" element={<TVDisplay />} />
              </Route>
            </Route>

            {/* Receptionist Pages */}
            <Route element={<ProtectedRoute allowedRoles={["doctor"]} />}>
              <Route path="/doctor" element={<DoctorLayout />}>
                <Route index element={<DoctorDashboard />} />
                <Route path="queue" element={<TodayQueue />} />
                <Route path="prescription" element={<AddPrescription />} />
                <Route path="report" element={<AddReport />} />
              </Route>
            </Route>

            {/* Errors */}
            <Route path="/403" element={<Unauthorized />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
