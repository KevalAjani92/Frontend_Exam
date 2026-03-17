import React, { useEffect, useState } from "react";
import api from "../../utils/axios";

export default function TVDisplay() {
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [queue, setQueue] = useState([]);

  const fetchQueue = async () => {
    try {
      const res = await api.get(`/queue?date=${date}`);
      setQueue(res.data || []);
    } catch (err) {
      console.error("Failed to load queue");
    }
  };

  useEffect(() => {
    fetchQueue();
    const interval = setInterval(fetchQueue, 5000);
    return () => clearInterval(interval);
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

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4 px-3">
        <h3 className="fw-bold">Live Queue Display</h3>
        <input
          type="date"
          className="form-control"
          style={{ maxWidth: "200px" }}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
      {queue.length === 0 ? (
        <div className="text-center text-muted py-5">
          No queue for selected date
        </div>
      ) : (
        <div className="row g-4 px-3">
          {queue
            .filter((q) => q.status !== "done")
            .map((q) => (
              <div key={q.id} className="col-6 col-md-4 col-lg-3">
                <div className="card text-center shadow-lg rounded-4 border-0 p-3 h-100 bg-light">
                  <h1 className="fw-bold mb-2">#{q.tokenNumber}</h1>

                  <div className="fw-medium">
                    {q.appointment?.patient?.name || "Unknown"}
                  </div>

                  <span
                    className={`badge px-3 py-2 rounded-pill ${getStatusBadge(
                      q.status,
                    )}`}
                  >
                    {q.status}
                  </span>
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
