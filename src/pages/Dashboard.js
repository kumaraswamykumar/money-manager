import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchDashboardData } from "../store/dashboardSlice"
import { fetchTransactions } from "../store/transactionsSlice"

export default function Dashboard() {
  const dispatch = useDispatch()

  // Dashboard state
  const { credit = 0, debit = 0, days = [], status, error } =
    useSelector(state => state.dashboard || {})

  // Transactions state
  const { items: transactions = [], status: txStatus } =
    useSelector(state => state.transactions || {})

  useEffect(() => {
    dispatch(fetchDashboardData())
    dispatch(fetchTransactions())
  }, [dispatch])

  if (status === "loading") return <p>Loading dashboard...</p>
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard</h2>

      {/* SUMMARY */}
      <div style={{ display: "flex", gap: 20, marginTop: 20 }}>
        <div>💰 Credit: ₹{credit}</div>
        <div>💸 Debit: ₹{debit}</div>
        <div>📊 Balance: ₹{credit - debit}</div>
      </div>

      {/* LAST 7 DAYS */}
      <h3 style={{ marginTop: 30 }}>Last 7 Days</h3>
      {days.length === 0 ? (
        <p>No data</p>
      ) : (
        days.map(day => (
          <div key={day.date}>
            {day.date} → ₹{day.total}
          </div>
        ))
      )}

      {/* RECENT TRANSACTIONS */}
      <h3 style={{ marginTop: 30 }}>Recent Transactions</h3>
      {transactions.length === 0 ? (
        <p>No transactions</p>
      ) : (
        <table border="1" cellPadding="6">
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.slice(0, 5).map(tx => (
              <tr key={tx.id}>
                <td>{tx.transaction_name || "N/A"}</td>
                <td>{tx.type || "N/A"}</td>
                <td>₹{tx.amount || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
