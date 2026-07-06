import { useState } from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import DashboardCards from "../components/DashboardCards";

export default function Expenses() {
	const [expenses, setExpenses] = useState([]);
	const [reloadKey, setReloadKey] = useState(0);

	const handleAdded = () => setReloadKey((k) => k + 1);

	return (
		<div style={{ padding: 12 }}>
			<h2>Expenses</h2>
			<ExpenseForm onAdded={handleAdded} />
			<ExpenseList onChange={(list) => setExpenses(list)} reload={reloadKey} />
			<h3 style={{ marginTop: 12 }}>Summary</h3>
			<DashboardCards expenses={expenses} />
		</div>
	);
}
