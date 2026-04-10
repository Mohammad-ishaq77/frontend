import { useState } from "react";
import API from "../services/api";

export default function Diabetes() {
	const [form, setForm] = useState({
		Pregnancies: "",
		Glucose: "",
		BloodPressure: "",
		SkinThickness: "",
		Insulin: "",
		BMI: "",
		DiabetesPedigreeFunction: "",
		Age: "",
	});
	const [result, setResult] = useState(null);
	const [loading, setLoading] = useState(false);

	const handleChange = (e) => {
		setForm({
			...form,
			[e.target.name]: e.target.value,
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		const required = [
			"Pregnancies",
			"Glucose",
			"BloodPressure",
			"SkinThickness",
			"Insulin",
			"BMI",
			"DiabetesPedigreeFunction",
			"Age",
		];

		const missing = required.filter(
			(key) => form[key] === "" || form[key] === null
		);
		if (missing.length) {
			alert("Please fill in all fields before predicting.");
			return;
		}

		try {
			setLoading(true);
			const payload = {
				Pregnancies: Number(form.Pregnancies),
				Glucose: Number(form.Glucose),
				BloodPressure: Number(form.BloodPressure),
				SkinThickness: Number(form.SkinThickness),
				Insulin: Number(form.Insulin),
				BMI: Number(form.BMI),
				DiabetesPedigreeFunction: Number(form.DiabetesPedigreeFunction),
				Age: Number(form.Age),
			};

			const res = await API.post("/predict/diabetes", payload);
			setResult(res.data);
		} catch (err) {
			alert("Prediction failed");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="page">
			<div className="card">
				<h2>Diabetes Risk Prediction</h2>
				<p className="muted">
					Provide key health indicators to estimate your diabetes risk.
				</p>

				<form className="form grid-2" onSubmit={handleSubmit}>
					<label className="field">
						<span>Pregnancies</span>
						<input
							name="Pregnancies"
							type="number"
							placeholder="0"
							onChange={handleChange}
						/>
					</label>

					<label className="field">
						<span>Glucose</span>
						<input
							name="Glucose"
							type="number"
							placeholder="120"
							onChange={handleChange}
						/>
					</label>

					<label className="field">
						<span>Blood Pressure</span>
						<input
							name="BloodPressure"
							type="number"
							placeholder="70"
							onChange={handleChange}
						/>
					</label>

					<label className="field">
						<span>Skin thickness</span>
						<input
							name="SkinThickness"
							type="number"
							placeholder="20"
							onChange={handleChange}
						/>
					</label>

					<label className="field">
						<span>Insulin</span>
						<input
							name="Insulin"
							type="number"
							placeholder="80"
							onChange={handleChange}
						/>
					</label>

					<label className="field">
						<span>BMI</span>
						<input
							name="BMI"
							type="number"
							step="0.1"
							placeholder="26.5"
							onChange={handleChange}
						/>
					</label>

					<label className="field">
						<span>Diabetes pedigree function</span>
						<input
							name="DiabetesPedigreeFunction"
							type="number"
							step="0.01"
							placeholder="0.5"
							onChange={handleChange}
						/>
					</label>

					<label className="field">
						<span>Age</span>
						<input
							name="Age"
							type="number"
							placeholder="35"
							onChange={handleChange}
						/>
					</label>

					<div className="field full-width">
						<button type="submit" className="btn btn-primary" disabled={loading}>
							{loading ? "Predicting..." : "Predict"}
						</button>
					</div>
				</form>

				{result && (
					<div className="result">
						<h3>Prediction Result</h3>
						{result.status === "success" && result.data ? (
							<>
								<div className="risk-summary">
									<span
										className={`risk-pill ${
											result.data.result === "Diabetic"
												? "risk-high"
												: "risk-low"
										}`}
									>
										{result.data.result}
									</span>
									<span className="risk-probability">
										{(result.data.probability * 100).toFixed(1)}% probability
									</span>
								</div>
								<div className="risk-bar">
									<div
										className="risk-bar-fill"
										style={{
											width: `${Math.min(
												result.data.probability * 100,
												100
											)}%`,
										}}
									/>
								</div>
							</>
						) : (
							<pre>{JSON.stringify(result, null, 2)}</pre>
						)}
					</div>
				)}
			</div>
		</div>
	);
}
