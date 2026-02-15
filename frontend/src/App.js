import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import VendorDashboard from "./pages/VendorDashboard";
import AdminEvents from "./pages/AdminEvents";
import AdminAssignments from "./pages/AdminAssignments";
import AdminPerformance from "./pages/AdminPerformance";
import AdminVendors from "./pages/AdminVendors";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/vendor" element={<VendorDashboard />} />
        <Route path="/admin/events" element={<AdminEvents />} />
        <Route path="/admin/assignments" element={<AdminAssignments />} />
        <Route path="/admin/performance" element={<AdminPerformance />} />
        <Route path="/admin/vendors" element={<AdminVendors />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
