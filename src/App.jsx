import { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="container">

      {/* HOME */}
      {page === "home" && (
        <div className="button-container">
          <button onClick={() => setPage("login")}>
            Open Login
          </button>

          <button onClick={() => setPage("register")}>
            Open Registration
          </button>
        </div>
      )}

      {/* LOGIN */}
      {page === "login" && (
        <div className="modal">
          <h2>Login</h2>
          <input type="text" placeholder="Username" />
          <input type="password" placeholder="Password" />

          <div className="actions">
            <button onClick={() => setPage("home")}>Cancel</button>
            <button onClick={() => setPage("dashboard")}>
              Login
            </button>
          </div>
        </div>
      )}

      {/* REGISTER */}
      {page === "register" && (
        <div className="modal">
          <h2>Registration</h2>
          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email" />
          <input type="text" placeholder="Username" />
          <input type="password" placeholder="Password" />

          <div className="actions">
            <button onClick={() => setPage("home")}>Cancel</button>
            <button onClick={() => setPage("dashboard")}>
              Register
            </button>
          </div>
        </div>
      )}

      {/* DASHBOARD */}
      {page === "dashboard" && (
        <div className="modal dashboard">
          <h2>Dashboard 🚀</h2>
          <p>Welcome back! Here’s your quick overview:</p>

          <div className="stats">
            <div className="stat-box">
              <h3>24</h3>
              <p>Tasks</p>
            </div>

            <div className="stat-box">
              <h3>5</h3>
              <p>Messages</p>
            </div>

            <div className="stat-box">
              <h3>3</h3>
              <p>Notifications</p>
            </div>
          </div>

          <button onClick={() => setPage("home")}>
            Logout
          </button>
        </div>
      )}

    </div>
  );
}

export default App;
