import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import axios from "axios";
import "../styles/vendor.css";

export default function VendorDashboard() {
  const [assignments, setAssignments] = useState([]);
  const token = localStorage.getItem("token");

  const fetchAssignments = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/assignments/my",
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setAssignments(res.data);
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  const updateStatus = async (id, status) => {
    await axios.put(
      `http://localhost:5000/api/assignments/${id}/status`,
      { status },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchAssignments();
  };

  const complete = async (id) => {
    await axios.put(
      `http://localhost:5000/api/assignments/${id}/complete`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchAssignments();
  };

  return (
    <Layout>
      <h1>My Assignments</h1>

      <div className="vendor-grid">
        {assignments.map((a) => (
          <div key={a._id} className="vendor-card">
            <h3>{a.event.title}</h3>
            <p>{a.event.description}</p>

            <span className={`status ${a.status}`}>
              {a.status}
            </span>

            {a.status === "assigned" && (
              <div className="actions">
                <button
                  className="accept"
                  onClick={() => updateStatus(a._id, "accepted")}
                >
                  Accept
                </button>

                <button
                  className="reject"
                  onClick={() => updateStatus(a._id, "rejected")}
                >
                  Reject
                </button>
              </div>
            )}

            {a.status === "accepted" && (
              <button
                className="complete"
                onClick={() => complete(a._id)}
              >
                Mark Completed
              </button>
            )}
          </div>
        ))}
      </div>
    </Layout>
  );
}
