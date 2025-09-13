import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { logout, user } = useContext(AuthContext);
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    "New order received",
    "Product stock low",
    "New customer registered"
  ];

  return (
    <div className="navbar">
      <div>Welcome, {user?.email}</div>
      <div style={{ display: "flex", alignItems: "center", position: "relative" }}>
        <div 
          className="notification-bell"
          onClick={() => setShowNotifications(!showNotifications)}
        >
          🔔 <span>{notifications.length}</span>
        </div>
        {showNotifications && (
          <div className="notifications-dropdown">
            <ul>
              {notifications.map((n, index) => <li key={index}>{n}</li>)}
            </ul>
          </div>
        )}
        <button
          className="button button-danger"
          onClick={logout}
          style={{ marginLeft: "20px" }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
