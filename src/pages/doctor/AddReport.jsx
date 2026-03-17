import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../../utils/axios";
import { toast } from "sonner";

export default function AddReport() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const appointmentId = searchParams.get("appointmentId");
  const [formData, setFormData] = useState({
    diagnosis: "",
    testRecommended: "",
    remarks: "",
  });
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async () => {
    if (!formData.diagnosis) {
      toast.error("Diagnosis is required");
      return;
    }
    try {
      setLoading(true);
      await api.post(`/reports/${appointmentId}`, formData);
      toast.success("Medical report added successfully");
      navigate(-1);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to save report");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="container py-4" style={{ maxWidth: "700px" }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Add Medical Report</h4>
        <button className="btn btn-light" onClick={() => navigate(-1)}>
          ← Back
        </button>
      </div>
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <div className="mb-3">
            <label className="form-label fw-medium small">Appointment ID</label>
            <input
              type="text"
              className="form-control bg-light"
              value={appointmentId}
              disabled
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-medium small">
              Diagnosis <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              name="diagnosis"
              className="form-control"
              placeholder="e.g. Viral Fever"
              value={formData.diagnosis}
              onChange={handleChange}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-medium small">
              Test Recommended
            </label>
            <input
              type="text"
              name="testRecommended"
              className="form-control"
              placeholder="e.g. Blood Test"
              value={formData.testRecommended}
              onChange={handleChange}
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-medium small">Remarks</label>
            <textarea
              name="remarks"
              className="form-control"
              rows="3"
              placeholder="e.g. Rest for 3 days"
              value={formData.remarks}
              onChange={handleChange}
            />
          </div>
          <div className="text-end mt-4">
            <button
              className="btn btn-success px-4 fw-bold"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Saving..." : "Save Report"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
