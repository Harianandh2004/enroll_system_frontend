import React, { useState } from "react";
import axios from "axios";

function Add() {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const handleAdd = () => {
    if (!name || !role) {
      alert("Please fill all fields");
      return;
    }

    axios.post("https://enroll-system-backend.onrender.com/api/users", { name, role })
      .then(() => {
        alert("✅ User added successfully!");
        setName("");
        setRole("");
      })
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h2>Add User</h2>
      <input
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />{" "}
      <input
        placeholder="Enter role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />{" "}
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

export default Add;
