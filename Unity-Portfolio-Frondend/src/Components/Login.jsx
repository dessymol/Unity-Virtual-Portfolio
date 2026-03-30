import { useState, useEffect } from "react";

function Login() {
  const [users, setUsers] = useState([]);

  //  LOCAL (before deploy)
const API = "http://localhost:5000";
  //  AFTER DEPLOY (change later)
  // const API = "https://your-backend.onrender.com";

  useEffect(() => {
    getUsers();
  }, []);

  const getUsers = async () => {
    const res = await fetch(`${API}/api/admin/players`);
    const data = await res.json();
    setUsers(data);
  };

  const banUser = async (id) => {
    await fetch(`${API}/api/admin/ban/${id}`, {
      method: "PUT"
    });

    getUsers();
  };

  return (
    <div style={styles.dashboard}>
      <h2>Admin Dashboard</h2>

      {users.map((u) => (
        <div
          key={u._id}
          style={{
            ...styles.card,
            opacity: u.banned ? 0.5 : 1
          }}
        >
          <div>
            <h4>{u.name}</h4>
            <p>{u.email}</p>
          </div>

          <button
            style={u.banned ? styles.unbanBtn : styles.banBtn}
            onClick={() => banUser(u._id)}
          >
            {u.banned ? "UNBAN" : "BAN"}
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  dashboard: {
    padding: "20px",
    background: "#0b1328",
    minHeight: "100vh",
    color: "#f4f7fb"
  },
  card: {
    background: "#101a35",
    padding: "15px",
    margin: "10px 0",
    borderRadius: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1px solid #2a4270"
  },
  banBtn: {
    background: "#d35454",
    color: "#fff",
    border: "none",
    padding: "8px 15px",
    borderRadius: "5px",
    cursor: "pointer"
  },
  unbanBtn: {
    background: "#2e8b57",
    color: "#fff",
    border: "none",
    padding: "8px 15px",
    borderRadius: "5px",
    cursor: "pointer"
  }
};

export default Login;