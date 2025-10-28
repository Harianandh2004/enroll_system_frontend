import React, { useState } from "react";
import axios from "axios";

function Delete() {
  const [id, setId] = useState("");

  const handleDelete = () => {
    if (!id) {
      alert("Enter ID to delete");
      return;
    }

    axios.delete(`https://enroll-system-backend.onrender.com/api/users/${id}`)
      .then(() => alert("✅ User deleted"))
      .catch(err => {
        if (err.response && err.response.status === 404)
          alert("❌ User not found");
        else
          console.error(err);
      });
  };

  return (
    <div>
      <h2>Delete User</h2>
      <input
        placeholder="Enter ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />{" "}
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default Delete;
