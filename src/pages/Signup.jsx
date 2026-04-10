import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

export default function Signup() {
	const navigate = useNavigate();

	const [form, setForm] = useState({
		name: "",
		email: "",
		password: "",
		confirmPassword: "",
	});

	const [loading, setLoading] = useState(false);

	const handleChange = (e) => {
		setForm({
			...form,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!form.name || !form.email || !form.password) {
			alert("Please fill in all fields");
			return;
		}

		if (form.password !== form.confirmPassword) {
			alert("Passwords do not match");
			return;
		}

		try {
			setLoading(true);
			await API.post("/auth/signup", {
				name: form.name,
				email: form.email,
				password: form.password,
			});
			alert("Account created. You can now log in.");
			navigate("/");
		} catch (err) {
			alert("Signup failed");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="page page-auth">
			<div className="card auth-card">
				<h2>Create your account</h2>
				<p className="muted">Sign up to start using the AI health tools.</p>

				<form onSubmit={handleSubmit} className="form">
					<label className="field">
						<span>Name</span>
						<input
							name="name"
							type="text"
							placeholder="Jane Doe"
							value={form.name}
							onChange={handleChange}
						/>
					</label>

					<label className="field">
						<span>Email</span>
						<input
							name="email"
							type="email"
							placeholder="you@example.com"
							value={form.email}
							onChange={handleChange}
						/>
					</label>

					<label className="field">
						<span>Password</span>
						<input
							name="password"
							type="password"
							placeholder="••••••••"
							value={form.password}
							onChange={handleChange}
						/>
					</label>

					<label className="field">
						<span>Confirm password</span>
						<input
							name="confirmPassword"
							type="password"
							placeholder="••••••••"
							value={form.confirmPassword}
							onChange={handleChange}
						/>
					</label>

					<button className="btn btn-primary" type="submit" disabled={loading}>
						{loading ? "Creating account..." : "Sign up"}
					</button>
				</form>

				<p className="muted">
					Already have an account? <Link to="/">Login</Link>
				</p>
			</div>
		</div>
	);
}
