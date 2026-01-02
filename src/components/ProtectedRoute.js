import { useSelector } from "react-redux"
import { Navigate } from "react-router-dom"

export default function ProtectedRoute({ children, role }) {
  const profile = useSelector(state => state.profile)

  // show loading until profile is fetched
  if (!profile || profile.status === "loading") return <p>Loading...</p>

  // safe check for role
  if (role && profile.role !== role) return <Navigate to="/" replace />

  return children
}
