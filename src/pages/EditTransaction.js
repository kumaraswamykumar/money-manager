import { useLocation, useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { editTransaction } from "../store/transactionsSlice"
import { useState } from "react"

export default function EditTransaction() {
  const { state } = useLocation()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [form, setForm] = useState(state)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(editTransaction(form))
    navigate("/transactions")
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Transaction</h2>

      <input
        name="amount"
        value={form.amount}
        onChange={handleChange}
      />

      <select name="type" value={form.type} onChange={handleChange}>
        <option value="credit">Credit</option>
        <option value="debit">Debit</option>
      </select>

      <input
        name="description"
        value={form.description}
        onChange={handleChange}
      />

      <button type="submit">Update</button>
    </form>
  )
}
