import { useEffect, useState } from "react";
import API from "../services/api";

export default function ExpenseList({ onChange, reload }) {
	const [items, setItems] = useState([]);

	const load = async () => {
		try {
			const res = await API.get("/expenses");
			setItems(res.data);
			if (onChange) onChange(res.data);
		} catch (err) {
			console.error(err);
		}
	};

	useEffect(() => {
		load();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [reload]);

	const remove = async (id) => {
		if (!confirm("Delete this expense?")) return;
		await API.delete(`/expenses/${id}`);
		load();
	};

	return (
		<div>
			{items.map((e) => (
				<div key={e._id} style={{ padding: 8, borderBottom: "1px solid #eee" }}>
					<div>
						<strong>{e.title}</strong> — ₹{e.amount} ({e.type})
					</div>
					<div style={{ fontSize: 12 }}>{new Date(e.date).toLocaleString()}</div>
					<button onClick={() => remove(e._id)} style={{ marginTop: 6 }}>Delete</button>
				</div>
			))}
		</div>
	);
}
