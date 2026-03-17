import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="d-flex align-items-center justify-content-center vh-100 bg-white">
      <div className="text-center p-4">
        <h1 className="display-1 fw-bold text-dark">404</h1>

        <h4 className="mb-3">Page Not Found</h4>

        <p className="text-muted mb-4">
          The page you are looking for might have been removed or does not
          exist.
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
