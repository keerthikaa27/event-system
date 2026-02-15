import { useState } from "react";
import Layout from "../components/Layout";
import axios from "axios";

export default function AdminPerformance() {
  const [vendorId, setVendorId] = useState("");
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");

  const fetchPerformance = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/assignments/performance/${vendorId}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setData(res.data);
  };

  return (
    <Layout>
      <h1>Vendor Performance</h1>

      <input
        placeholder="Enter Vendor ID"
        onChange={(e) => setVendorId(e.target.value)}
      />
      <button onClick={fetchPerformance}>Get Report</button>

      {data && (
        <div>
          <h3>Total Events: {data.summary[0]?.totalEvents}</h3>
          <h3>Avg Score: {data.summary[0]?.avgScore}</h3>

          <h4>Recent</h4>
          {data.recent.map((r) => (
            <div key={r._id}>{r.evaluation}</div>
          ))}
        </div>
      )}
    </Layout>
  );
}
