import { configureStore } from "@reduxjs/toolkit"
import transactionsReducer from "./transactionsSlice"
import dashboardReducer from "./dashboardSlice"
import profileReducer from "./profileSlice"

const store = configureStore({
  reducer: {
    transactions: transactionsReducer,
    dashboard: dashboardReducer,
    profile: profileReducer,
  },
})

export default store
