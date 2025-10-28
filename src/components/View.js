import React, { useEffect, useState } from "react";
import axios from "axios";

function View() {
  const [users, setUsers] = useState([]);

  const loadData = () => {
    axios.get("https://enroll-system-backend.onrender.com/api/users")
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div>
      <h2>View Users</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default View;
