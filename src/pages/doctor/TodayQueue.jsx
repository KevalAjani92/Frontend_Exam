import React, { useEffect, useState } from "react";
import api from "../../utils/axios";
import { useNavigate } from "react-router-dom";

export default function TodayQueue() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [queue, setQueue] = useState([]);

  const navigate = useNavigate();
  const fetchQueue = async () => {
    setLoading(true);
    try {
      const res = await api.get("/doctor/queue");

      if (Array.isArray(res.data)) {
        setQueue(res.data);
      } else {
        setError("Invalid response format");
      }
    } catch (err) {
      setError(err?.response?.data?.message || "Failed to load queue.");
      setQueue([]);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchQueue();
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
      default:
        return "bg-secondary";
    }
  };
  return (
    <div className="card border-0 shadow-sm rounded-4">
      <div className="card-header bg-white border-bottom-0 p-4">
        <h5 className="fw-bold mb-0">Today's Queue</h5>
      </div>
      <div className="table-responsive px-4 pb-4">
        {loading ? (
          <div className="text-center py-5">Loading queue...</div>
        ) : error ? (
          <div className="text-center py-5 text-danger">{error}</div>
        ) : queue.length === 0 ? (
          <div className="text-center py-5 text-muted">
            No patients in queue
          </div>
        ) : (
          <table className="table table-hover align-middle">
            <thead className="table-light text-uppercase small">
              <tr>
                <th>Token</th>
                <th>Patient Name</th>
                <th>Status</th>
                <th>Appointment ID</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {queue.map((q) => (
                <tr
                  key={q.id}
                  className={q.status === "in_progress" ? "table-primary" : ""}
                >
                  <td className="fw-bold text-primary">#{q.tokenNumber}</td>
                  <td className="fw-medium">{q.patientName}</td>
                  <td>
                    <span
                      className={`badge px-3 py-2 rounded-pill ${getStatusBadge(
                        q.status,
                      )}`}
                    >
                      {q.status}
                    </span>
                  </td>
                  <td>#{q.appointmentId}</td>
                  <td>
                    <div className="d-flex gap-2 flex-wrap">
                      <button
                        className="btn btn-sm btn-outline-primary"
                        onClick={() =>
                          navigate(
                            `/doctor/prescription?appointmentId=${q.appointmentId}`,
                          )
                        }
                      >
                        Add Medicine
                      </button>
                      <button
                        className="btn btn-sm btn-outline-success"
                        onClick={() =>
                          navigate(
                            `/doctor/report?appointmentId=${q.appointmentId}`,
                          )
                        }
                      >
                        Add Report
                      </button>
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
