import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { getCreditDebitTotals, getDayWiseTotals } from "../api/transactionsApi"

export const fetchDashboardData = createAsyncThunk(
  "dashboard/fetchDashboardData",
  async (_, { rejectWithValue }) => {
    try {
      const totals = await getCreditDebitTotals() // now returns {credit, debit}
      const days = await getDayWiseTotals()

      return {
        credit: totals.credit,
        debit: totals.debit,
        days: days || [],
      }
    } catch (err) {
      return rejectWithValue(err.message)
    }
  }
)

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    credit: 0,
    debit: 0,
    days: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchDashboardData.pending, state => {
        state.status = "loading"
        state.error = null
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.status = "success"
        state.credit = action.payload.credit
        state.debit = action.payload.debit
        state.days = action.payload.days
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload
      })
  },
})

export default dashboardSlice.reducer
