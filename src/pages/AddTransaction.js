import { useState } from "react"
import { useDispatch } from "react-redux"
import { createTransaction } from "../store/transactionsSlice"
import { useNavigate } from "react-router-dom"

export default function AddTransaction() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    amount: "",
    type: "credit",
    description: "",
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(createTransaction(form))
    navigate("/transactions")
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Transaction</h2>

      <input
        name="amount"
        placeholder="Amount"
        value={form.amount}
        onChange={handleChange}
        required
      />

      <select name="type" value={form.type} onChange={handleChange}>
        <option value="credit">Credit</option>
        <option value="debit">Debit</option>
      </select>

      <input
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />

      <button type="submit">Add</button>
    </form>
  )
}
