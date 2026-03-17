import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axios";
import { toast } from "sonner";

export default function UserForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);
    try {
      const res = await api.post("/admin/users", formData);
      console.log(res);
      if (res) {
        toast.success("User Added");
        navigate("/admin/users");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed TO Create User", error.message);
    }
  };

  return (
    <div className="card border-0 shadow-sm rounded-4">
      <div className="card-header bg-white border-bottom p-4 d-flex justify-content-between align-items-center">
        <div>
          <h5 className="fw-bold text-dark mb-0">
            Add User (Receptionist / Doctor / Patient)
          </h5>
          <p className="text-muted small mb-0 mt-1">
            Create a new user for your clinic system.
          </p>
        </div>

        <button
          className="btn btn-light fw-medium"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button>
      </div>
      <div className="card-body p-4 p-xl-5">
        <form onSubmit={handleSubmit}>
          <h6
            className="text-uppercase text-muted fw-bold mb-3 small"
            style={{ letterSpacing: "1px" }}
          >
            User Information
          </h6>
          <div className="row g-4 mb-4">
            <div className="col-md-6">
              <label className="form-label fw-medium small">
                Full Name <span className="text-danger">*</span>
              </label>
              <input
                type="text"
                name="name"
                className="form-control form-control-lg bg-light border-0"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium small">
                Email <span className="text-danger">*</span>
              </label>
              <input
                type="email"
                name="email"
                className="form-control form-control-lg bg-light border-0"
                placeholder="Enter email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium small">
                Password <span className="text-danger">*</span>
              </label>
              <input
                type="password"
                name="password"
                className="form-control form-control-lg bg-light border-0"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium small">
                Role <span className="text-danger">*</span>
              </label>
              <select
                name="role"
                className="form-select form-select-lg bg-light border-0"
                value={formData.role}
                onChange={handleChange}
                required
              >
                <option value="">Select Role...</option>
                <option value="doctor">Doctor</option>
                <option value="receptionist">Receptionist</option>
                <option value="patient">Patient</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium small">
                Phone Number (Optional)
              </label>
              <input
                type="tel"
                name="phone"
                className="form-control form-control-lg bg-light border-0"
                placeholder="+91 XXXXX XXXXX"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="d-flex justify-content-end gap-3 pt-3 border-top">
            <button type="button" className="btn btn-light px-4 fw-medium">
              Cancel
            </button>

            <button
              type="submit"
              className="btn btn-primary px-5 fw-bold shadow-sm"
            >
              Save User
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
