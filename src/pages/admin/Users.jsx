import { Plus } from "lucide-react";
import React, { useEffect, useState } from "react";
import api from "../../utils/axios";
import { Link } from "react-router-dom";

export default function Users() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const res = await api.get("/admin/users");
        if (Array.isArray(res.data)) {
          setUsers(res.data);
        } else {
          setError("Invalid response format");
        }
      } catch (err) {
        setError(err?.response?.data?.message || "Failed to load users.");
        setUsers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const getRoleBadgeClass = (role) => {
    switch (role) {
      case "admin":
        return "bg-success bg-opacity-10 text-success";

      case "doctor":
        return "bg-info bg-opacity-10 text-info";

      case "receptionist":
        return "bg-warning bg-opacity-10 text-warning";

      case "patient":
        return "bg-secondary bg-opacity-10 text-secondary";

      default:
        return "bg-light text-dark";
    }
  };

  return (
    <div className="card border-0 shadow-sm rounded-4">
      <div className="card-header bg-white border-bottom-0 p-4 d-flex justify-content-between align-items-center">
        <h5 className="fw-bold text-dark mb-0">Clinic Users</h5>
        <Link
          to={"/admin/users/add"}
          className="btn btn-primary shadow-sm text-nowrap d-flex align-items-center gap-2"
        >
          <Plus size={18} />
          Add User
        </Link>
      </div>

      <div className="table-responsive px-4 pb-4">
        {loading ? (
          <div className="text-center py-5 text-muted">Loading users...</div>
        ) : error ? (
          <div className="text-center py-5 text-danger">{error}</div>
        ) : users.length === 0 ? (
          <div className="text-center py-5 text-muted">No users found</div>
        ) : (
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light text-muted small text-uppercase">
              <tr>
                <th className="fw-semibold py-3">User</th>
                <th className="fw-semibold py-3">Email</th>
                <th className="fw-semibold py-3">Role</th>
                <th className="fw-semibold py-3">Phone</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="d-flex align-items-center">
                      <div className="fw-bold text-dark">{user.name}</div>
                    </div>
                  </td>
                  <td className="text-muted fw-medium">{user.email}</td>
                  <td>
                    <span
                      className={`badge px-3 py-2 rounded-pill ${getRoleBadgeClass(user.role)}`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="text-muted">{user.phone || "N/A"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
