import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axios";

export default function Reports() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchReports = async () => {
      setLoading(true);
      try {
        const res = await api.get("/reports/my");
        setData(res.data || []);
      } catch (err) {
        console.error("Failed to load reports");
        setData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchReports();
  }, []);
  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  return (
    <div className="container py-4" style={{ maxWidth: "900px" }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Medical Reports</h4>
      </div>
      {loading ? (
        <div className="text-center py-5 text-muted">Loading...</div>
      ) : data.length === 0 ? (
        <div className="text-center text-muted py-5">No reports available</div>
      ) : (
        <div className="row g-4">
          {data.map((r) => (
            <div key={r.id} className="col-12 col-md-6">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h6 className="fw-bold mb-0">
                      {r.doctor?.name || "Doctor"}
                    </h6>
                    <small className="text-muted">
                      {formatDate(r.createdAt)}
                    </small>
                  </div>
                  <small className="text-muted">
                    {formatDate(r.appointment?.appointmentDate)} •{" "}
                    {r.appointment?.timeSlot}
                  </small>
                  <hr className="my-2" />
                  <div className="mb-2">
                    <small className="text-muted">Diagnosis</small>
                    <div className="fw-bold text-danger">{r.diagnosis}</div>
                  </div>
                  <div className="mb-2">
                    <small className="text-muted">Test Recommended</small>
                    <div className="fw-medium">
                      {r.testRecommended || "N/A"}
                    </div>
                  </div>
                  <div>
                    <small className="text-muted">Remarks</small>
                    <div className="fw-medium">{r.remarks || "N/A"}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
