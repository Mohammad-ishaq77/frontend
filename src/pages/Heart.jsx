import { useState } from "react";
import API from "../services/api";

export default function Heart() {
  const [form, setForm] = useState({
    Age: "",
    Sex: "",
    ChestPainType: "",
    RestingBP: "",
    Cholesterol: "",
    FastingBS: "0",
    RestingECG: "",
    MaxHR: "",
    ExerciseAngina: "",
    Oldpeak: "",
    ST_Slope: "",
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
    // Basic required-field check to avoid 422 from ML service
    const required = [
      "Age",
      "Sex",
      "ChestPainType",
      "RestingBP",
      "Cholesterol",
      "FastingBS",
      "RestingECG",
      "MaxHR",
      "ExerciseAngina",
      "Oldpeak",
      "ST_Slope",
    ];

    const missing = required.filter((key) => form[key] === "" || form[key] === null);
    if (missing.length) {
      alert("Please fill in all fields before predicting.");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        ...form,
        Age: Number(form.Age),
        RestingBP: Number(form.RestingBP),
        Cholesterol: Number(form.Cholesterol),
        FastingBS: Number(form.FastingBS),
        MaxHR: Number(form.MaxHR),
        Oldpeak: Number(form.Oldpeak),
      };

      const res = await API.post("/predict/heart", payload);
      setResult(res.data);
    } catch {
      alert("Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Heart Risk Prediction</h2>
        <p className="muted">
          Fill in the basic clinical information to estimate heart-disease
          risk.
        </p>

        <form className="form grid-2" onSubmit={handleSubmit}>
          <label className="field">
            <span>Age</span>
            <input
              name="Age"
              type="number"
              placeholder="60"
              onChange={handleChange}
            />
          </label>

          <label className="field">
            <span>Sex</span>
            <select name="Sex" onChange={handleChange} defaultValue="">
              <option value="" disabled>
                Select
              </option>
              <option value="M">Male</option>
              <option value="F">Female</option>
            </select>
          </label>

          <label className="field">
            <span>Chest pain type</span>
            <select
              name="ChestPainType"
              onChange={handleChange}
              defaultValue=""
            >
              <option value="" disabled>
                Select
              </option>
              <option value="TA">Typical angina (TA)</option>
              <option value="ATA">Atypical angina (ATA)</option>
              <option value="NAP">Non-anginal pain (NAP)</option>
              <option value="ASY">Asymptomatic (ASY)</option>
            </select>
          </label>

          <label className="field">
            <span>Resting BP</span>
            <input
              name="RestingBP"
              type="number"
              placeholder="160"
              onChange={handleChange}
            />
          </label>

          <label className="field">
            <span>Cholesterol</span>
            <input
              name="Cholesterol"
              type="number"
              placeholder="300"
              onChange={handleChange}
            />
          </label>

          <label className="field">
            <span>Fasting blood sugar &gt; 120 mg/dl</span>
            <select name="FastingBS" onChange={handleChange} defaultValue="0">
              <option value="0">No (0)</option>
              <option value="1">Yes (1)</option>
            </select>
          </label>

          <label className="field">
            <span>Resting ECG</span>
            <select name="RestingECG" onChange={handleChange} defaultValue="">
              <option value="" disabled>
                Select
              </option>
              <option value="Normal">Normal</option>
              <option value="ST">ST</option>
              <option value="LVH">LVH</option>
            </select>
          </label>

          <label className="field">
            <span>Max heart rate (MaxHR)</span>
            <input
              name="MaxHR"
              type="number"
              placeholder="110"
              onChange={handleChange}
            />
          </label>

          <label className="field">
            <span>Exercise induced angina</span>
            <select
              name="ExerciseAngina"
              onChange={handleChange}
              defaultValue=""
            >
              <option value="" disabled>
                Select
              </option>
              <option value="N">No (N)</option>
              <option value="Y">Yes (Y)</option>
            </select>
          </label>

          <label className="field">
            <span>Oldpeak (ST depression)</span>
            <input
              name="Oldpeak"
              type="number"
              step="0.1"
              placeholder="3.5"
              onChange={handleChange}
            />
          </label>

          <label className="field">
            <span>ST slope</span>
            <select name="ST_Slope" onChange={handleChange} defaultValue="">
              <option value="" disabled>
                Select
              </option>
              <option value="Up">Up</option>
              <option value="Flat">Flat</option>
              <option value="Down">Down</option>
            </select>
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
                      result.data.risk === "High Risk" ? "risk-high" : "risk-low"
                    }`}
                  >
                    {result.data.risk}
                  </span>
                  <span className="risk-probability">
                    {(result.data.probability * 100).toFixed(1)}% probability
                  </span>
                </div>
                <div className="risk-bar">
                  <div
                    className="risk-bar-fill"
                    style={{ width: `${Math.min(result.data.probability * 100, 100)}%` }}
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