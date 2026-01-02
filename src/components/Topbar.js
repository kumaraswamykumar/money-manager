import { useLocation, useNavigate } from "react-router-dom"

export default function Topbar() {
  const location = useLocation()
  const navigate = useNavigate()

  const getTitle = () => {
    if (location.pathname.includes("transactions")) return "Transactions"
    if (location.pathname.includes("profile")) return "Profile"
    if (location.pathname.includes("admin")) return "Admin"
    return "Dashboard"
  }

  const logout = () => {
    // token based logout (frontend)
    localStorage.clear()
    navigate("/")
  }

  return (
    <div
      style={{
        height: 60,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #ccc",
        padding: "0 20px",
      }}
    >
      <h3>{getTitle()}</h3>

      <div>
        <button onClick={() => navigate("/transactions")}>
          Transactions
        </button>
        <button onClick={logout} style={{ marginLeft: 10 }}>
          Logout
        </button>
      </div>
    </div>
  )
}
