import api from "./axiosClient"

export const getProfile = () => api.get("/profile")
export const getUserId = () => api.get("/get-user-id")
