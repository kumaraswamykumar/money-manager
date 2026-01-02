import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchProfile } from "../store/profileSlice"

export default function Profile() {
  const dispatch = useDispatch()
  const { user } = useSelector(s => s.profile)

  useEffect(() => {
    dispatch(fetchProfile())
  }, [dispatch])

  if (!user) return null

  return (
    <div>
      <h2>Profile</h2>
      <p>Name: {user.name}</p>
      <p>Role: {user.role}</p>
    </div>
  )
}
