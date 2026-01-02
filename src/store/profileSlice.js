import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { getProfile } from "../api/profileApi"

// Async thunk to fetch profile from API
export const fetchProfile = createAsyncThunk(
  "profile/fetch",
  async () => {
    const res = await getProfile()
    // Ensure API response has a profile object
    return res?.data?.profile || null
  }
)

const profileSlice = createSlice({
  name: "profile",
  initialState: {
    user: null,    // stores user object
    role: "user",  // default role
    status: "idle" // loading status
  },
  reducers: {
    // Manual profile update
    setProfile: (state, action) => {
      const profile = action.payload || {}
      state.user = profile
      state.role = profile.role || "user"
    }
  },
  extraReducers: builder => {
    builder
      .addCase(fetchProfile.pending, state => {
        state.status = "loading"
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        const profile = action.payload || {}
        state.user = profile
        state.role = profile.role || "user"
        state.status = "success"
      })
      .addCase(fetchProfile.rejected, state => {
        state.status = "failed"
        state.user = null
        state.role = "user"
      })
  }
})

export default profileSlice.reducer
