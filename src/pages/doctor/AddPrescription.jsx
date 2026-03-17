import React, { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../../utils/axios";
import { toast } from "sonner";

export default function AddPrescription() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const appointmentId = searchParams.get("appointmentId");

  const [medicines, setMedicines] = useState([]);
  const [notes, setNotes] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [medicineForm, setMedicineForm] = useState({
    name: "",
    dosage: "",
    duration: "",
  });
  const handleAddMedicine = () => {
    if (!medicineForm.name || !medicineForm.dosage || !medicineForm.duration) {
      toast.error("All fields are required");
      return;
    }

    setMedicines([...medicines, medicineForm]);
    setMedicineForm({ name: "", dosage: "", duration: "" });
    setShowModal(false);
  };
  const removeMedicine = (index) => {
    const updated = medicines.filter((_, i) => i !== index);
    setMedicines(updated);
  };
  const handleSubmit = async () => {
    if (medicines.length === 0) {
      toast.error("Add at least one medicine");
      return;
    }
    console.log(medicines);
    try {
      await api.post(`/prescriptions/${appointmentId}`, {
        medicines,
        notes,
      });
      toast.success("Prescription saved successfully");
      navigate(-1);
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to save");
    }
  };

  return (
    <div className="container py-4" style={{ maxWidth: "800px" }}>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Add Prescription</h4>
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
            <button
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
            >
              + Add Medicine
            </button>
          </div>
          {medicines.length === 0 ? (
            <div className="text-center text-muted py-4">
              No medicines added
            </div>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Dosage</th>
                  <th>Duration</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {medicines.map((med, index) => (
                  <tr key={index}>
                    <td>{med.name}</td>
                    <td>{med.dosage}</td>
                    <td>{med.duration}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => removeMedicine(index)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <div className="mt-4">
            <label className="form-label fw-medium small">
              Notes (Optional)
            </label>
            <textarea
              className="form-control"
              placeholder="e.g. After food"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          <div className="text-end mt-4">
            <button
              className="btn btn-success px-4 fw-bold"
              onClick={handleSubmit}
            >
              Save Prescription
            </button>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Add Medicine</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>

              <div className="modal-body">
                <input
                  type="text"
                  placeholder="Medicine Name"
                  className="form-control mb-2"
                  value={medicineForm.name}
                  onChange={(e) =>
                    setMedicineForm({ ...medicineForm, name: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Dosage (e.g. 500mg)"
                  className="form-control mb-2"
                  value={medicineForm.dosage}
                  onChange={(e) =>
                    setMedicineForm({ ...medicineForm, dosage: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Duration (e.g. 5 days)"
                  className="form-control"
                  value={medicineForm.duration}
                  onChange={(e) =>
                    setMedicineForm({
                      ...medicineForm,
                      duration: e.target.value,
                    })
                  }
                />
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-light"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button className="btn btn-primary" onClick={handleAddMedicine}>
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
