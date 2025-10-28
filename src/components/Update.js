import React, { useState } from "react";
import axios from "axios";

function Update() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");

  const handleUpdate = () => {
    if (!id) {
      alert("Enter ID to update");
      return;
    }

    axios.put(`https://enroll-system-backend.onrender.com/api/users/${id}`, { name, role })
      .then(() => alert("✅ User updated!"))
      .catch(err => {
        if (err.response && err.response.status === 404)
          alert("❌ User not found");
        else
          console.error(err);
      });
  };

  return (
    <div>
      <h2>Update User</h2>
      <input
        placeholder="Enter ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />{" "}
      <input
        placeholder="Enter new name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />{" "}
      <input
        placeholder="Enter new role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      />{" "}
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}

export default Update;
