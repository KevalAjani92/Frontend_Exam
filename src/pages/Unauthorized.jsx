import { User2Icon } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Unauthorized() {
  const navigate = useNavigate();

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
      <div
        className="card shadow-lg border-0 text-center p-4"
        style={{ maxWidth: "400px", width: "100%", borderRadius: "15px" }}
      >
        <div className="mb-4">
          <div
            className="bg-danger bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center"
            style={{ width: "70px", height: "70px" }}
          >
            <User2Icon size={50} />
          </div>
        </div>

        <h2 className="fw-bold mb-2">Access Denied</h2>

        <p className="text-muted mb-4">
          You don’t have permission to access this page.
        </p>

        <div className="d-flex gap-2 justify-content-center">
          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate(-1)}
          >
            Go Back
          </button>

          <button className="btn btn-primary" onClick={() => navigate("/")}>
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
