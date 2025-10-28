import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Add from "./components/Add";
import View from "./components/View";
import Update from "./components/Update";
import Delete from "./components/Delete";

function App() {
  const linkStyle = {
    color: "white",
    marginRight: "15px",
    textDecoration: "none",
  };

  return (
    <Router>
      <div>
        <nav style={{ backgroundColor: "#222", padding: "10px" }}>
          <Link to="/add" style={linkStyle}>Add</Link>
          <Link to="/view" style={linkStyle}>View</Link>
          <Link to="/update" style={linkStyle}>Update</Link>
          <Link to="/delete" style={linkStyle}>Delete</Link>
        </nav>

        <div style={{ padding: "20px" }}>
          <Routes>
            <Route path="/add" element={<Add />} />
            <Route path="/view" element={<View />} />
            <Route path="/update" element={<Update />} />
            <Route path="/delete" element={<Delete />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
