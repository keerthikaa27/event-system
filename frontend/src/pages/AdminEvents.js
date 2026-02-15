import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import axios from "axios";
import "../styles/events.css";

export default function AdminEvents() {
  const [events, setEvents] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
  });

  const token = localStorage.getItem("token");

  const fetchEvents = async () => {
    const res = await axios.get("http://localhost:5000/api/events", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setEvents(res.data);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const createEvent = async () => {
    await axios.post(
      "http://localhost:5000/api/events",
      form,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setShowModal(false);
    fetchEvents();
  };

  const updateStatus = async (id, status) => {
    await axios.put(
      `http://localhost:5000/api/events/${id}/status`,
      { status },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchEvents();
  };

  return (
    <Layout>
      <div className="events-header">
        <h1>Events</h1>
        <button onClick={() => setShowModal(true)}>+ Create Event</button>
      </div>

      <div className="events-table">
        {events.map((e) => (
          <div key={e._id} className="event-card">
            <h3>{e.title}</h3>
            <p>{e.description}</p>
            <span>{new Date(e.date).toLocaleDateString()}</span>

            <div className="status">
              <b>Status:</b> {e.lifecycle}
            </div>

            <div className="actions">
              <button onClick={() => updateStatus(e._id, "scheduled")}>
                Schedule
              </button>
              <button onClick={() => updateStatus(e._id, "ongoing")}>
                Start
              </button>
              <button onClick={() => updateStatus(e._id, "completed")}>
                Complete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>Create Event</h2>

            <input
              placeholder="Title"
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />
            <input
              placeholder="Description"
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />
            <input
              type="date"
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
            />

            <button onClick={createEvent}>Create</button>
          </div>
        </div>
      )}
    </Layout>
  );
}
