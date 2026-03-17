import React, { useEffect, useState } from "react";
import api from "../../utils/axios";
import { toast } from "sonner";

export default function QueueManage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [queue, setQueue] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const fetchQueue = async () => {
    setLoading(true);
    try {
      const res = await api.get(`/queue?date=${date}`);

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
  }, [date]);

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

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/queue/${id}`, { status });
      toast.success(`Marked as ${status}`);
      fetchQueue();
    } catch (err) {
      console.error(err);
      toast.error(err?.response?.data?.message || "Failed to update status");
    }
  };

  return (
    <div className="card border-0 shadow-sm rounded-4">
      <div className="card-header bg-white border-bottom-0 p-4 d-flex justify-content-between align-items-center">
        <h5 className="fw-bold mb-0">Queue Management</h5>
        <input
          type="date"
          className="form-control"
          style={{ maxWidth: "200px" }}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
      <div className="table-responsive px-4 pb-4">
        {loading ? (
          <div className="text-center py-5">Loading queue...</div>
        ) : error ? (
          <div className="text-center py-5 text-danger">{error}</div>
        ) : queue.length === 0 ? (
          <div className="text-center py-5 text-muted">
            No queue entries found
          </div>
        ) : (
          <table className="table table-hover align-middle">
            <thead className="table-light text-uppercase small">
              <tr>
                <th>Token</th>
                <th>Patient</th>
                <th>Phone</th>
                <th>Time</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {queue.map((q) => (
                <tr key={q.id}>
                  <td className="fw-bold text-primary">#{q.tokenNumber}</td>
                  <td>{q.appointment?.patient?.name || "-"}</td>
                  <td>{q.appointment?.patient?.phone || "-"}</td>
                  <td>{q.appointment?.timeSlot || "-"}</td>
                  <td>
                    <span
                      className={`badge px-3 py-2 rounded-pill ${getStatusBadge(
                        q.status,
                      )}`}
                    >
                      {q.status}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex gap-2 flex-wrap">
                      {/* {q.status === "queued" && (
                        <button
                          className="btn btn-sm btn-outline-warning"
                          onClick={() => updateStatus(q.id, "waiting")}
                        >
                          Arrived
                        </button>
                      )} */}
                      {q.status === "waiting" && (
                        <>
                          <button
                            className="btn btn-sm btn-outline-primary"
                            onClick={() =>
                              updateStatus(q.appointment?.id, "in-progress")
                            }
                          >
                            in_progress
                          </button>

                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() =>
                              updateStatus(q.appointment?.id, "skipped")
                            }
                          >
                            Skip
                          </button>
                        </>
                      )}
                      {q.status === "in_progress" && (
                        <button
                          className="btn btn-sm btn-outline-success"
                          onClick={() =>
                            updateStatus(q.appointment?.id, "done")
                          }
                        >
                          Complete
                        </button>
                      )}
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
