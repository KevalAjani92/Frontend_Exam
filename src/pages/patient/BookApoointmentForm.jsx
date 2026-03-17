import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../utils/axios";
import { toast } from "sonner";

export default function BookAppointmentForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    appointmentDate: "",
    timeSlot: "",
  });

  const timeSlots = [
    "09:00-09:15",
    "09:15-09:30",
    "09:30-09:45",
    "09:45-10:00",
    "10:00-10:15",
    "10:15-10:30",
    "10:30-10:45",
    "10:45-11:00",
    "11:00-11:15",
    "11:15-11:30",
    "11:30-11:45",
    "11:45-12:00",
    "14:00-14:15",
    "14:15-14:30",
    "14:30-14:45",
    "14:45-15:00",
    "15:00-15:15",
    "15:15-15:30",
    "15:30-15:45",
    "15:45-16:00",
  ];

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
      const res = await api.post("/appointments", formData);

      if (res) {
        toast.success("Appointment Booked Successfully");
        navigate("/patient/appointments");
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to book appointment");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8">
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-header bg-white border-bottom p-4 d-flex justify-content-between align-items-center">
              <div>
                <h5 className="fw-bold text-dark mb-0">Book Appointment</h5>
                <p className="text-muted small mb-0 mt-1">
                  Select date and time slot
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
                <div className="row g-4 mb-4">
                  {/* Date */}
                  <div className="col-12">
                    <label className="form-label fw-medium small">
                      Appointment Date
                    </label>
                    <input
                      type="date"
                      name="appointmentDate"
                      className="form-control form-control-lg bg-light border-0"
                      value={formData.appointmentDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  {/* Time Slot */}
                  <div className="col-12">
                    <label className="form-label fw-medium small">
                      Time Slot
                    </label>
                    <select
                      name="timeSlot"
                      className="form-select form-select-lg bg-light border-0"
                      value={formData.timeSlot}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select Time Slot</option>
                      {timeSlots.map((slot, index) => (
                        <option key={index} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="d-flex justify-content-end gap-3 pt-3 border-top">
                  <button
                    type="button"
                    className="btn btn-light px-4 fw-medium"
                    onClick={() => navigate(-1)}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn btn-success px-5 fw-bold shadow-sm"
                  >
                    Book Appointment
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
