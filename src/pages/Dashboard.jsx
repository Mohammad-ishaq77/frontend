import { Link } from "react-router-dom";

export default function Dashboard() {
	return (
		<div className="page page-dashboard">
			<section className="card hero-card dashboard-hero">
				<div className="dashboard-hero-main">
					<h1>Welcome to AI Health Assistant</h1>
					<p>
						Run quick risk checks for common conditions using
						machine‑learning models. Choose a tool to get a
						personalized prediction.
					</p>
					<div className="hero-actions">
						<Link to="/disease" className="btn btn-primary">
							Disease prediction
						</Link>
						<Link to="/heart" className="btn btn-secondary">
							Heart risk
						</Link>
						<Link to="/diabetes" className="btn btn-ghost">
							Diabetes
						</Link>
					</div>
				</div>
				<div className="dashboard-hero-side">
					<div className="dashboard-pill-row">
						<span className="badge">Disease</span>
						<span className="badge">Heart</span>
						<span className="badge">Diabetes</span>
					</div>
					<p className="muted small">
						Recent results are stored securely so you can review your
						progress from the history page.
					</p>
				</div>
			</section>

			<section className="grid-3">
				<div className="info-card">
					<h3>Disease</h3>
					<p>
						Enter a combination of symptoms and get a ranked list of
						possible conditions.
					</p>
				</div>

				<div className="info-card">
					<h3>Heart</h3>
					<p>
						Use basic clinical metrics such as age, blood pressure and
						cholesterol to estimate heart‑disease risk.
					</p>
				</div>

				<div className="info-card">
					<h3>History</h3>
					<p>
						Review your previous predictions and track changes over time.
					</p>
					<Link to="/history" className="link-inline">
						View history
					</Link>
				</div>
			</section>
		</div>
	);
}
