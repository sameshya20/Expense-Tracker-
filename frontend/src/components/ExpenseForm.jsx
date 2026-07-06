import { useState } from "react";
import API from "../services/api";

export default function ExpenseForm({ onAdded }) {
	const [title, setTitle] = useState("");
	const [amount, setAmount] = useState(0);
	const [type, setType] = useState("expense");

	const submit = async (e) => {
		e.preventDefault();
		try {
			await API.post("/expenses", { title, amount, type });
			setTitle("");
			setAmount(0);
			if (onAdded) onAdded();
		} catch (err) {
			console.error(err);
			alert("Error adding expense");
		}
	};

	return (
		<form onSubmit={submit} style={{ marginBottom: 12 }}>
			<input
				placeholder="Title"
				value={title}
				onChange={(e) => setTitle(e.target.value)}
				required
			/>
			<input
				type="number"
				placeholder="Amount"
				value={amount}
				onChange={(e) => setAmount(e.target.value)}
				required
				style={{ marginLeft: 8 }}
			/>
			<select value={type} onChange={(e) => setType(e.target.value)} style={{ marginLeft: 8 }}>
				<option value="expense">Expense</option>
				<option value="income">Income</option>
			</select>
			<button style={{ marginLeft: 8 }} type="submit">Add</button>
		</form>
	);
}
