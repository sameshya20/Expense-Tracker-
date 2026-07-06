import React from "react";

export default function DashboardCards({ expenses = [] }) {
	const income = expenses
		.filter((e) => e.type === "income")
		.reduce((s, e) => s + Number(e.amount || 0), 0);
	const expense = expenses
		.filter((e) => e.type === "expense")
		.reduce((s, e) => s + Number(e.amount || 0), 0);

	return (
		<div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
			<div style={{ padding: 12, border: "1px solid #ddd" }}>
				<strong>Income</strong>
				<div>₹{income}</div>
			</div>
			<div style={{ padding: 12, border: "1px solid #ddd" }}>
				<strong>Expenses</strong>
				<div>₹{expense}</div>
			</div>
			<div style={{ padding: 12, border: "1px solid #ddd" }}>
				<strong>Balance</strong>
				<div>₹{income - expense}</div>
			</div>
		</div>
	);
}
