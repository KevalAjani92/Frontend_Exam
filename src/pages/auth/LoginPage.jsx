import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Hospital, Lock, Mail } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { toast } from "sonner";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [credential, setCredential] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setCredential({ ...credential, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(credential.email, credential.password);

      if (res.success) {
        toast.success("Logged In Successfully");
        const role = res.user.role;
        switch (role) {
          case "admin":
            navigate("/admin");
            break;
          case "receptionist":
            navigate("/receptionist");
            break;
          case "doctor":
            navigate("/doctor");
            break;
          case "patient":
            navigate("/patient");
            break;
          default:
            navigate("/login");
        }
      } else {
        toast.error(res.message || "Login failed");
      }
    } catch (error) {
      toast.error("Failed To Login");
      console.error(error);
    }
  };
  return (
    <div
      className="vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg,#16a34a 0%, #4ade80 100%)",
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-7 col-lg-4">
            <div className="card border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <div
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                    style={{
                      width: "60px",
                      height: "60px",
                      backgroundColor: "#dcfce7",
                    }}
                  >
                    <Hospital size={28} color="#16a34a" />
                  </div>
                  <h3 className="fw-bold text-dark">Clinic Queue</h3>
                  <p className="text-muted small">
                    Sign in to access the hospital dashboard
                  </p>
                </div>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-medium small">
                      Email Address
                    </label>
                    <div className="input-group input-group-lg">
                      <span className="input-group-text bg-white border-end-0">
                        <Mail />
                      </span>
                      <input
                        name="email"
                        type="email"
                        className="form-control border-start-0"
                        placeholder="admin@hospital.com"
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <div className="d-flex justify-content-between mb-1">
                      <label className="form-label fw-medium small mb-0">
                        Password
                      </label>
                    </div>
                    <div className="input-group input-group-lg">
                      <span className="input-group-text bg-white border-end-0">
                        <Lock />
                      </span>
                      <input
                        name="password"
                        type="password"
                        className="form-control border-start-0"
                        placeholder="••••••••"
                        onChange={handleChange}
                      />
                    </div>
                  </div>
                  <button
                    className="btn w-100 fw-bold shadow-sm mb-3"
                    style={{
                      backgroundColor: "#16a34a",
                      color: "white",
                      borderRadius: "10px",
                    }}
                  >
                    Sign In
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
