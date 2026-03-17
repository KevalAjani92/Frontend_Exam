import { useAuth } from "../../context/AuthContext";
import { Building2, User, Mail, Hash } from "lucide-react";

export default function ReceptionistDashboard() {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading...</div>;

  return (
    <div className="container-fluid">
      <div className="card border-0 shadow-sm rounded-4 w-100">
        <div className="card-body p-4">
          <div className="d-flex align-items-center gap-3 mb-4">
            <div
              className="rounded-circle shadow-sm border border-3 border-white d-flex align-items-center justify-content-center bg-light"
              style={{ width: "70px", height: "70px" }}
            >
              <User size={32} className="text-primary" />
            </div>
            <div>
              <h5 className="fw-bold text-dark mb-1">{user?.name}</h5>
              <p className="text-muted mb-0">Receptionist Dashboard</p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-md-6 col-sm-4">
              <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3">
                <Building2 size={20} className="text-primary" />
                <div>
                  <p className="text-muted mb-0 small">Clinic</p>
                  <h6 className="fw-semibold mb-0">{user?.clinicName}</h6>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-sm-4">
              <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3">
                <Hash size={20} className="text-success" />
                <div>
                  <p className="text-muted mb-0 small">Clinic Code</p>
                  <h6 className="fw-semibold mb-0">{user?.clinicCode}</h6>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-sm-6">
              <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3">
                <Mail size={20} className="text-danger" />
                <div>
                  <p className="text-muted mb-0 small">Email</p>
                  <h6 className="fw-semibold mb-0">{user?.email}</h6>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-sm-6">
              <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3">
                <User size={20} className="text-info" />
                <div>
                  <p className="text-muted mb-0 small">Role</p>
                  <h6 className="fw-semibold mb-0 text-capitalize">
                    {user?.role}
                  </h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
