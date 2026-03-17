import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../utils/axios";
import { toast } from "sonner";

export default function AppointmentDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/appointments/${id}`);
        setData(res.data);
      } catch (err) {
        toast.error("Failed to load appointment");
      } finally {
        setLoading(false);
      }
    };

    fetchDetail();
  }, [id]);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  if (loading) return <div className="text-center py-5">Loading...</div>;
  if (!data) return <div className="text-center py-5">No Data Found</div>;

  return (
    <div className="container py-4" style={{ maxWidth: "900px" }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Appointment Details</h4>
        <button className="btn btn-light" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body">
          <h6 className="fw-bold mb-3">Appointment Info</h6>

          <div className="row g-3">
            <div className="col-md-6">
              <small className="text-muted">Date</small>
              <div className="fw-medium">
                {formatDate(data.appointmentDate)}
              </div>
            </div>

            <div className="col-md-6">
              <small className="text-muted">Time</small>
              <div className="fw-medium">{data.timeSlot}</div>
            </div>

            <div className="col-md-6">
              <small className="text-muted">Token</small>
              <div className="fw-bold text-primary">
                #{data.queueEntry?.tokenNumber || "-"}
              </div>
            </div>

            <div className="col-md-6">
              <small className="text-muted">Queue Status</small>
              <div className="fw-medium text-capitalize">
                {data.queueEntry?.status || "N/A"}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="card border-0 shadow-sm rounded-4 mb-4">
        <div className="card-body">
          <h6 className="fw-bold mb-3">Medicines (Prescription)</h6>

          {!data.prescription ? (
            <div className="text-center py-4">
              <div className="text-muted">No prescription available</div>
              <small className="text-muted">
                Doctor will add after consultation
              </small>
            </div>
          ) : (
            <>
              <div className="mb-3">
                <small className="text-muted">Doctor</small>
                <div className="fw-medium">
                  {data.prescription.doctor?.name}
                </div>
              </div>

              <table className="table table-sm align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Name</th>
                    <th>Dosage</th>
                    <th>Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {data.prescription.medicines.map((med, index) => (
                    <tr key={index}>
                      <td className="fw-medium">{med.name}</td>
                      <td>{med.dosage}</td>
                      <td>{med.duration} days</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {data.prescription.notes && (
                <div className="mt-3">
                  <small className="text-muted">Notes</small>
                  <div className="fw-medium">{data.prescription.notes}</div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body">
          <h6 className="fw-bold mb-3">Medical Reports</h6>
          {!data.report ? (
            <div className="text-center py-4">
              <div className="text-muted">No report available</div>
              <small className="text-muted">
                Doctor will add after consultation
              </small>
            </div>
          ) : (
            <>
              <div className="mb-3">
                <small className="text-muted">Doctor</small>
                <div className="fw-medium">{data.report.doctor?.name}</div>
              </div>
              <div className="row g-3">
                <div className="col-md-6">
                  <small className="text-muted">Diagnosis</small>
                  <div className="fw-medium text-danger">
                    {data.report.diagnosis}
                  </div>
                </div>
                <div className="col-md-6">
                  <small className="text-muted">Test Recommended</small>
                  <div className="fw-medium">
                    {data.report.testRecommended || "N/A"}
                  </div>
                </div>
                <div className="col-12">
                  <small className="text-muted">Remarks</small>
                  <div className="fw-medium">
                    {data.report.remarks || "N/A"}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
