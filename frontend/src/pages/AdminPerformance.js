import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import "../styles/performance.css";
import axios from "axios";

export default function AdminPerformance() {
  const [vendors, setVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState("");
  const [data, setData] = useState(null);

  const token = localStorage.getItem("token");

  // fetch vendors
  const fetchVendors = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/users/vendors",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setVendors(res.data);
  };

  // fetch performance
  const fetchPerformance = async (vendorId) => {
    if (!vendorId) return;

    const res = await axios.get(
      `http://localhost:5000/api/assignments/performance/${vendorId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setData(res.data);
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  return (
    <Layout>
      <h1>Vendor Performance</h1>

      {/* Dropdown */}
      <select
        onChange={(e) => {
          setSelectedVendor(e.target.value);
          fetchPerformance(e.target.value);
        }}
      >
        <option>Select Vendor</option>
        {vendors.map((v) => (
          <option key={v._id} value={v._id}>
            {v.name}
          </option>
        ))}
      </select>

      {/* Performance */}
      {data && (
  <div className="performance-wrapper">
    <div className="stats-row">
      <div className="stat-card">
        <h4>Total Events</h4>
        <p>{data.totalEvents}</p>
      </div>

      <div className="stat-card">
        <h4>Average Score</h4>
        <p>{data.avgScore?.toFixed(1)}</p>
      </div>
    </div>

    <h3 className="section-heading">Recent Assignments</h3>

    <div className="recent-grid">
      {data.recent.map((a) => (
        <div key={a._id} className="recent-card">
          <h4>{a.event?.title}</h4>

          <div className="recent-meta">
            <span className="score-badge">Score: {a.score}</span>
            <span className="status-badge">{a.status}</span>
          </div>

          <small>
            Completed on: {new Date(a.updatedAt).toLocaleDateString()}
          </small>
        </div>
      ))}
    </div>
  </div>
)}

    </Layout>
  );
}
