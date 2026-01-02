import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import {
  getAllTransactions,
  addTransaction,
  updateTransaction,
  deleteTransaction,
} from "../api/transactionsApi"

/* ================= FETCH ================= */
export const fetchTransactions = createAsyncThunk(
  "transactions/fetch",
  async (_, { rejectWithValue }) => {
    try {
      return await getAllTransactions()
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

/* ================= ADD ================= */
export const createTransaction = createAsyncThunk(
  "transactions/add",
  async (data, { rejectWithValue }) => {
    try {
      const response = await addTransaction(data)
      return response   // ✅ return API response
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

/* ================= UPDATE ================= */
export const editTransaction = createAsyncThunk(
  "transactions/update",
  async (data, { rejectWithValue }) => {
    try {
      const response = await updateTransaction(data)
      return response   // ✅ updated transaction
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

/* ================= DELETE ================= */
export const removeTransaction = createAsyncThunk(
  "transactions/delete",
  async (id, { rejectWithValue }) => {
    try {
      await deleteTransaction(id)
      return id
    } catch (error) {
      return rejectWithValue(error.message)
    }
  }
)

/* ================= SLICE ================= */
const transactionsSlice = createSlice({
  name: "transactions",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: builder => {
    builder

      /* ========== FETCH ========== */
      .addCase(fetchTransactions.pending, state => {
        state.status = "loading"
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.status = "success"
        state.items = action.payload || []
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.status = "failed"
        state.error = action.payload
      })

      /* ========== ADD ========== */
      .addCase(createTransaction.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
      })

      /* ========== UPDATE ========== */
      .addCase(editTransaction.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          t => t.id === action.payload.id
        )
        if (index !== -1) {
          state.items[index] = action.payload
        }
      })

      /* ========== DELETE ========== */
      .addCase(removeTransaction.fulfilled, (state, action) => {
        state.items = state.items.filter(
          t => t.id !== action.payload
        )
      })
  },
})

export default transactionsSlice.reducer
