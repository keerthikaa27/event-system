import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import axios from "axios";
import "../styles/dashboard.css";

export default function AdminDashboard() {
  const token = localStorage.getItem("token");

  const [stats, setStats] = useState({});
  const [events, setEvents] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [bestVendor, setBestVendor] = useState(null);
  const [modal, setModal] = useState("");
  const [assignments, setAssignments] = useState([]);

  const fetchData = async () => {
    const e = await axios.get("http://localhost:5000/api/events", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const v = await axios.get("http://localhost:5000/api/users/vendors", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const a = await axios.get("http://localhost:5000/api/assignments", {
      headers: { Authorization: `Bearer ${token}` },
    });

    setAssignments(a.data);

    const best = await axios.get(
      "http://localhost:5000/api/assignments/best-vendor",
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setEvents(e.data);
    setVendors(v.data);
    setBestVendor(best.data);

    setStats({
      totalEvents: e.data.length,
      totalVendors: v.data.length,
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Layout>
      <h1 className="dashboard-title">Admin Dashboard</h1>

      <div className="hero-section">
        <h2>Welcome back, Admin</h2>
        <p className="text-box">
          Monitor events, vendor performance, and operational progress.
        </p>
      </div>

      <div className="dashboard-grid">
        <div className="card glow" onClick={() => setModal("events")}>
          <h3>Total Events</h3>
          <p className="text-box">{stats.totalEvents}</p>
        </div>

        <div className="card glow" onClick={() => setModal("vendors")}>
          <h3>Total Vendors</h3>
          <p className="text-box">{stats.totalVendors}</p>
        </div>

        <div className="card glow" onClick={() => setModal("best")}>
          <h3>Top Vendor</h3>
          <p className="text-box">
            {bestVendor?.vendor?.name || "Loading..."}
          </p>
        </div>
      </div>

      <h2 className="section-title">Event Progress</h2>

      <div className="event-progress">
        {events.map((e) => {
          const eventAssignments = assignments.filter(
          a => a.event._id === e._id
          );

          // Ignore rejected vendors
          const activeAssignments = eventAssignments.filter(
          a => a.status !== "rejected"
          );

          const completed = activeAssignments.filter(
          a => a.status === "completed"
          ).length;

          const progress = activeAssignments.length
          ? Math.round((completed / activeAssignments.length) * 100)
          : 100; 

          return (
            <div key={e._id} className="progress-card">
              <h4>{e.title}</h4>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <span className="text-box">{progress}%</span>
            </div>
          );
        })}
      </div>

      {/* MODAL */}
      {modal && (
        <div className="modal">
          <div className="modal-content">
            <button onClick={() => setModal("")}>Close</button>

            {modal === "events" &&
              events.map((e) => (
                <div key={e._id} className="modal-card text-box">
                  {e.title}
                </div>
              ))}

            {modal === "vendors" &&
              vendors.map((v) => (
                <div key={v._id} className="modal-card text-box">
                  {v.name}
                </div>
              ))}

            {modal === "best" && (
              <div>
                <h2>{bestVendor?.vendor?.name}</h2>
                <p className="text-box">
                  Avg Score: {bestVendor?.avgScore?.toFixed(1)}
                </p>

                {bestVendor?.assignments?.map((a) => (
                  <div key={a._id} className="modal-card text-box">
                    {a.event.title} → {a.score}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
}
