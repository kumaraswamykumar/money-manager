import { NavLink, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"

export default function Sidebar() {
  const navigate = useNavigate()
  const { user, role } = useSelector(state => state.profile)

  return (
    <div style={{ width: "30%", padding: 20, borderRight: "1px solid #ccc" }}>
      
      {/* LOGO */}
      <h2
        style={{ cursor: "pointer" }}
        onClick={() => navigate("/")}
      >
        💰 Money Matters
      </h2>

      {/* MENU */}
      <nav style={{ marginTop: 30 }}>
        <div>
          <NavLink to="/">Dashboard</NavLink>
        </div>
        <div>
          <NavLink to="/transactions">Transactions</NavLink>
        </div>
        <div>
          <NavLink to="/profile">Profile</NavLink>
        </div>

        {/* ADMIN ONLY */}
        {role === "admin" && (
          <div>
            <NavLink to="/admin">Admin</NavLink>
          </div>
        )}
      </nav>

      {/* USER INFO */}
      <div style={{ marginTop: 40 }}>
        <p><b>User:</b> {user?.name || "User"}</p>
        <p><b>Role:</b> {role}</p>
      </div>
    </div>
  )
}
