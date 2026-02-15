import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import axios from "axios";

export default function AdminVendors() {
  const [vendors, setVendors] = useState([]);
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const token = localStorage.getItem("token");

  const fetchVendors = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/users/vendors",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setVendors(res.data);
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  const createVendor = async () => {
    await axios.post(
      "http://localhost:5000/api/auth/register",
      { ...form, role: "vendor" },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setShow(false);
    fetchVendors();
  };

  return (
    <Layout>
      <h1>Vendors</h1>

      <button onClick={() => setShow(true)}>+ Add Vendor</button>

      <div className="vendor-grid">
        {vendors.map(v => (
          <div key={v._id} className="vendor-card">
            <h3>{v.name}</h3>
            <p>{v.email}</p>
          </div>
        ))}
      </div>

      {show && (
        <div className="modal">
          <div className="modal-content">
            <h3>Create Vendor</h3>

            <input
              placeholder="Name"
              onChange={e =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              placeholder="Email"
              onChange={e =>
                setForm({ ...form, email: e.target.value })
              }
            />

            <input
              placeholder="Password"
              onChange={e =>
                setForm({ ...form, password: e.target.value })
              }
            />

            <button onClick={createVendor}>Create</button>
          </div>
        </div>
      )}
    </Layout>
  );
}
