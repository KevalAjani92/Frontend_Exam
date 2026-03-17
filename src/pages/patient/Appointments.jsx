import React, { useEffect, useState } from "react";
import api from "../../utils/axios";
import { Link } from "react-router-dom";

export default function Appointments() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      setLoading(true);
      try {
        const res = await api.get("/appointments/my");

        if (Array.isArray(res.data)) {
          setAppointments(res.data);
        } else {
          setError("Invalid response format");
        }
      } catch (err) {
        setError(
          err?.response?.data?.message || "Failed to load appointments.",
        );
        setAppointments([]);
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case "waiting":
        return "bg-warning text-dark";
      case "in_progress":
        return "bg-primary";
      case "done":
        return "bg-success";
      case "skipped":
        return "bg-danger";
      case "queued":
        return "bg-secondary";
      default:
        return "bg-light text-dark";
    }
  };

  return (
    <div className="card border-0 shadow-sm rounded-4">
      <div className="card-header bg-white border-bottom-0 p-4 d-flex justify-content-between align-items-center">
        <h5 className="fw-bold text-dark mb-0">My Appointments</h5>
      </div>

      <div className="table-responsive px-4 pb-4">
        {loading ? (
          <div className="text-center py-5 text-muted">
            Loading appointments...
          </div>
        ) : error ? (
          <div className="text-center py-5 text-danger">{error}</div>
        ) : appointments.length === 0 ? (
          <div className="text-center py-5 text-muted">
            No appointments found
          </div>
        ) : (
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light text-muted small text-uppercase">
              <tr>
                <th className="fw-semibold py-3">Date</th>
                <th className="fw-semibold py-3">Time</th>
                <th className="fw-semibold py-3">Token</th>
                <th className="fw-semibold py-3">Status</th>
                <th className="fw-semibold py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt.id}>
                  <td className="fw-medium text-dark">
                    {new Date(appt.appointmentDate).toLocaleDateString(
                      "en-IN",
                      {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      },
                    )}
                  </td>
                  <td className="text-muted">{appt.timeSlot}</td>
                  <td className="fw-bold text-primary">
                    #{appt.queueEntry?.tokenNumber || "-"}
                  </td>

                  <td>
                    <span
                      className={`badge px-3 py-2 rounded-pill ${getStatusBadge(
                        appt.status,
                      )}`}
                    >
                      {appt.status}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <Link
                        to={`/patient/appointments/${appt.id}`}
                        className="btn btn-sm btn-outline-primary"
                      >
                        Medicines & Reports
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
