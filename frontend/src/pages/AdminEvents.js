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
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const [assignments, setAssignments] = useState([]);

  const token = localStorage.getItem("token");

  const fetchEvents = async () => {
  const res = await axios.get("http://localhost:5000/api/events", {
    headers: { Authorization: `Bearer ${token}` },
  });

  const a = await axios.get("http://localhost:5000/api/assignments", {
    headers: { Authorization: `Bearer ${token}` },
  });

  setEvents(res.data);
  setAssignments(a.data);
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
  console.log(assignments);


  return (
    <Layout>
      <div className="events-header">
        <h1>Events</h1>
        <button onClick={() => setShowModal(true)}>+ Create Event</button>
      </div>

      <div className="events-table">
        {events.map((e) => (
          <div key={e._id} className="event-card" onClick={() => {
          setSelectedEvent(e);
          setShowDetails(true);
          }}>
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

            {/* Event Details Modal */}
      {showDetails && selectedEvent && (
        <div className="modal">
          <div className="modal-content event-details">
            <h2>{selectedEvent.title}</h2>

            {assignments
              .filter(a => {
              if (!a.event) return false;
              return (a.event._id || a.event) === selectedEvent._id;
              })

              .map(a => (
                <div key={a._id} className="assignment-row">

                  <div>
                    <strong>{a.vendor.name}</strong>
                    <p>{a.vendor.email}</p>
                  </div>

                  <div className={`status ${a.status}`}>
                    {a.status}
                  </div>

                  {a.status === "rejected" && (
                    <span className="rejected-label">
                      Vendor rejected
                    </span>
                  )}

                  {a.score && (
                    <span className="score">
                      Score: {a.score}
                    </span>
                  )}

                </div>
              ))}

            <button
              onClick={() => setShowDetails(false)}
              className="close-btn"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </Layout>
  );
}
