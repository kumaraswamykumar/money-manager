import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchTransactions, removeTransaction } from "../store/transactionsSlice"
import { useNavigate } from "react-router-dom"

export default function Transactions() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  // ✅ Safe destructuring with defaults
  const { items: transactions = [], status = "idle" } = useSelector(
    state => state.transactions || {}
  )

  useEffect(() => {
    dispatch(fetchTransactions())
  }, [dispatch])

  if (status === "loading") {
    return <p>Loading transactions...</p>
  }

  return (
    <div>
      <h2>Transactions</h2>

      <button onClick={() => navigate("/add")} style={{ marginBottom: 20 }}>
        Add Transaction
      </button>

      {transactions.length === 0 ? (
        <p>No transactions found</p>
      ) : (
        transactions.map(t => (
          <div key={t.id} style={{ marginBottom: 10 }}>
            <span>
              {t.transaction_name || t.type} – ₹{t.amount || 0}
            </span>

            <button
              onClick={() => navigate("/edit", { state: t })}
              style={{ marginLeft: 10 }}
            >
              Edit
            </button>

            <button
              onClick={() => dispatch(removeTransaction(t.id))}
              style={{ marginLeft: 10 }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  )
}
