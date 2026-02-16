import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import axios from "axios";

export default function AdminVendors() {
  const [vendors, setVendors] = useState([]);
  const [show, setShow] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const token = localStorage.getItem("token");

  /* FETCH VENDOR */
  const fetchVendors = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/users/vendors",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setVendors(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch vendors");
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  /* CREATE VENDOR  */
  const createVendor = async () => {
    if (!form.name || !form.email || !form.password) {
      return alert("All fields required");
    }

    try {
      await axios.post(
        "http://localhost:5000/api/auth/register",
        { ...form, role: "vendor" },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setShow(false);
      setForm({ name: "", email: "", password: "" });
      fetchVendors();
    } catch (err) {
      console.error(err);
      alert("Error creating vendor");
    }
  };

  /*  DELETE VENDOR */
  const deleteVendor = async (id) => {
  try {
    await axios.delete(
      `http://localhost:5000/api/assignments/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    fetchVendors();
  } catch (err) {
    alert(err.response?.data?.message || "Failed to delete vendor");
  }
};

  return (
    <Layout>
      {/* HEADER*/}
      <div className="vendors-header">
        <h1>Vendors</h1>

        <button
          className="add-vendor-btn"
          onClick={() => setShow(true)}
        >
          + Add Vendor
        </button>
      </div>

      {/* GRID */}
      <div className="vendor-grid">
        {vendors.map((v) => (
          <div key={v._id} className="vendor-card">
            <div className="vendor-top">
              <h3>{v.name}</h3>

              <span
                className="delete-icon"
                onClick={() => deleteVendor(v._id)}
              >
                ✕
              </span>
            </div>

            <p>{v.email}</p>
          </div>
        ))}
      </div>

      {/*  MODAL */}
      {show && (
        <div className="modal">
          <div className="modal-content">
            <h3>Create Vendor</h3>

            <input
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              placeholder="Email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            <div className="modal-actions">
              <button onClick={createVendor}>Create</button>
              <button
                className="cancel-btn"
                onClick={() => setShow(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}
