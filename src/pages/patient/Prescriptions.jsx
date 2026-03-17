import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axios";

export default function Prescriptions() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(() => {
    const fetchPrescriptions = async () => {
      setLoading(true);
      try {
        const res = await api.get("/prescriptions/my");
        setData(res.data || []);
      } catch (err) {
        console.error("Failed to load prescriptions");
        setData([]);
      } finally {
        setLoading(false);
      }
    };
    fetchPrescriptions();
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
        <h4 className="fw-bold mb-0">Prescriptions</h4>
      </div>
      {loading ? (
        <div className="text-center py-5 text-muted">Loading...</div>
      ) : data.length === 0 ? (
        <div className="text-center text-muted py-5">
          No prescriptions available
        </div>
      ) : (
        <div className="row g-4">
          {data.map((p) => (
            <div key={p.id} className="col-12 col-md-6">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h6 className="fw-bold mb-0">
                      {p.doctor?.name || "Doctor"}
                    </h6>
                    <small className="text-muted">
                      {formatDate(p.createdAt)}
                    </small>
                  </div>
                  <small className="text-muted">
                    {formatDate(p.appointment?.appointmentDate)} •{" "}
                    {p.appointment?.timeSlot}
                  </small>
                  <hr className="my-2" />
                  <table className="table table-sm align-middle mb-2">
                    <thead className="table-light">
                      <tr>
                        <th>Name</th>
                        <th>Dosage</th>
                        <th>Days</th>
                      </tr>
                    </thead>
                    <tbody>
                      {p.medicines.map((med, i) => (
                        <tr key={i}>
                          <td className="fw-medium">{med.name}</td>
                          <td>{med.dosage}</td>
                          <td>{med.duration}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {p.notes && (
                    <div>
                      <small className="text-muted">Notes</small>
                      <div className="fw-medium">{p.notes}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
