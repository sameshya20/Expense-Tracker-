import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
	const { token, setToken } = useContext(AuthContext);
	const navigate = useNavigate();

	const logout = () => {
		localStorage.removeItem("token");
		setToken(null);
		navigate("/login");
	};

	return (
		<nav style={{ padding: 12, borderBottom: "1px solid #ddd", display: "flex", gap: 12 }}>
			<Link to="/">Dashboard</Link>
			<Link to="/expenses">Expenses</Link>
			{!token ? (
				<>
					<Link to="/login">Login</Link>
					<Link to="/register">Register</Link>
				</>
			) : (
				<button onClick={logout}>Logout</button>
			)}
		</nav>
	);
}
