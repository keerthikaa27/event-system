import { useState } from "react";
import Sidebar from "./Sidebar";
import "../styles/layout.css";

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="layout">
      <Sidebar open={open} setOpen={setOpen} />

      <div className={`main ${open ? "shift" : ""}`}>
        <button className="toggle" onClick={() => setOpen(!open)}>
          ☰
        </button>
        {children}
      </div>
    </div>
  );
}
