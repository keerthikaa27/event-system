import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import axios from "axios";
import "../styles/assignments.css";

export default function AdminAssignments() {
  const [events, setEvents] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [assignments, setAssignments] = useState([]);

  const [selectedEvent, setSelectedEvent] = useState("");
  const [selectedVendor, setSelectedVendor] = useState("");
  const [evaluation, setEvaluation] = useState({});


  const token = localStorage.getItem("token");

  const fetchData = async () => {
    const e = await axios.get("http://localhost:5000/api/events", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const a = await axios.get("http://localhost:5000/api/assignments", {
      headers: { Authorization: `Bearer ${token}` },
    });

    const v = await axios.get("http://localhost:5000/api/users/vendors", {
      headers: { Authorization: `Bearer ${token}` },
    });

    setEvents(e.data);
    setAssignments(a.data);
    setVendors(v.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const assign = async () => {
    await axios.post(
      "http://localhost:5000/api/assignments",
      { event: selectedEvent, vendor: selectedVendor },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchData();
  };

  return (
    <Layout>
      <h1>Assignments</h1>

      <div className="assign-box">
        <select onChange={(e) => setSelectedEvent(e.target.value)}>
          <option>Select Event</option>
          {events.map((e) => (
            <option key={e._id} value={e._id}>
              {e.title}
            </option>
          ))}
        </select>

        <select onChange={(e) => setSelectedVendor(e.target.value)}>
          <option>Select Vendor</option>
          {vendors.map((v) => (
            <option key={v._id} value={v._id}>
              {v.name}
            </option>
          ))}
        </select>

        <button onClick={assign}>Assign</button>
      </div>

      <div className="assignments-list">
        {assignments.map((a) => (
          <div key={a._id} className="assign-card">
  <h3>{a.event.title}</h3>
  <p> Assigned Vendor : {a.vendor.name}</p>
  <span>Status : {a.status}</span>

  {a.status === "completed" && !a.score && (
  <div className="evaluation">
    <input
      placeholder="Score (1-10)"
      onChange={(e) =>
        setEvaluation({
          ...evaluation,
          [a._id]: {
            ...evaluation[a._id],
            score: e.target.value,
          },
        })
      }
    />

    <button
      onClick={async () => {
        const data = evaluation[a._id];

        try {
  await axios.put(
    `http://localhost:5000/api/assignments/${a._id}/evaluate`,
    {
      score: Number(data?.score),
    },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  fetchData();
} catch (err) {
  console.log(err.response?.data);
  alert(err.response?.data?.message);
}

      }}
    >
      Evaluate
    </button>
  </div>
)}
{a.score && (
  <div className="evaluated-box">
    <span className="badge">Evaluated</span>
    <p>Score: {a.score}</p>
  </div>
)}
</div>
        ))}
      </div>
    </Layout>
  );
}
