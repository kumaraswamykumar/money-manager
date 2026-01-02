import Sidebar from "./Sidebar"
import Topbar from "./Topbar"

export default function AppLayout({ children }) {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN AREA */}
      <div style={{ width: "70%" }}>
        <Topbar />
        <div style={{ padding: 20 }}>
          {children}
        </div>
      </div>
    </div>
  )
}
