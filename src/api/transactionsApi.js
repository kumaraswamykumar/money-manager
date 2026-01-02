import axiosClient from "./axiosClient"

// Admin + User
export const getAllTransactions = async () => {
  const res = await axiosClient.get("/all-transactions")
  return res.data.transactions || []
}

// Dashboard totals
export const getCreditDebitTotals = async () => {
  const res = await axiosClient.get("/credit-debit-totals")
  // extract the totals object
  return res.data.totals || { credit: 0, debit: 0 }
}

// Last 7 days analytics
export const getDayWiseTotals = async () => {
  const res = await axiosClient.get("/daywise-totals-7-days")
  return res.data.last_7_days || []
}

// CRUD
export const addTransaction = async (data) => {
  await axiosClient.post("/add-transaction", data)
}

export const updateTransaction = async (data) => {
  await axiosClient.put("/update-transaction", data)
}

export const deleteTransaction = async (id) => {
  await axiosClient.delete("/delete-transaction", { data: { id } })
}
