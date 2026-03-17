import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { Building2, Hash, Users, Calendar } from "lucide-react";
import api from "../../utils/axios";

export default function Dashboard() {
  const { user, loading: userLoad } = useAuth();
  const [clinic, setClinic] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClinic = async () => {
      try {
        const res = await api.get("/admin/clinic");
        setClinic(res.data);
      } catch (err) {
        console.error("Failed to fetch clinic", err);
      } finally {
        setLoading(false);
      }
    };

    fetchClinic();
  }, []);

  if (loading || userLoad) return <div>Loading...</div>;

  return (
    <div className="container-fluid">
      <div
        className="card border-0 shadow-sm rounded-4 w-100"
        style={{ transition: "transform 0.2s" }}
      >
        <div className="card-body p-4">
          <div className="d-flex align-items-center gap-3 mb-4">
            <div
              className="rounded-circle shadow-sm border border-3 border-white d-flex align-items-center justify-content-center bg-light"
              style={{ width: "70px", height: "70px" }}
            >
              <Building2 size={32} className="text-primary" />
            </div>
            <div>
              <h5 className="fw-bold text-dark mb-1">{clinic?.name}</h5>
              <p className="text-primary fw-medium mb-0">
                Clinic Code: {clinic?.code}
              </p>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-md-3 col-sm-6">
              <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3">
                <Users size={20} className="text-primary" />
                <div>
                  <p className="text-muted mb-0 small">Users</p>
                  <h6 className="fw-semibold mb-0">{clinic?.userCount}</h6>
                </div>
              </div>
            </div>

            <div className="col-md-3 col-sm-6">
              <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3">
                <Calendar size={20} className="text-success" />
                <div>
                  <p className="text-muted mb-0 small">Appointments</p>
                  <h6 className="fw-semibold mb-0">
                    {" "}
                    {clinic?.appointmentCount}
                  </h6>
                </div>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="d-flex align-items-center gap-3 p-3 bg-light rounded-3">
                <Hash size={20} className="text-danger" />
                <div>
                  <p className="text-muted mb-0 small">Role</p>
                  <h6 className="fw-semibold mb-0 text-success">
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
