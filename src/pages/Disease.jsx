import { useState } from "react";
import API from "../services/api";

export default function Disease() {
  const [input, setInput] = useState("");
  const [symptoms, setSymptoms] = useState([]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const addSymptom = () => {
    const parts = input
      .split(/[,\n]/)
      .map((s) => s.trim())
      .filter(Boolean);

    if (!parts.length) return;

    setSymptoms((prev) => {
      const existing = new Set(prev.map((s) => s.toLowerCase()));
      const next = [...prev];
      parts.forEach((p) => {
        if (!existing.has(p.toLowerCase())) {
          next.push(p);
        }
      });
      return next;
    });

    setInput("");
    setError("");
  };

  const removeSymptom = (index) => {
    setSymptoms(symptoms.filter((_, i) => i !== index));
  };

  const clearSymptoms = () => {
    setSymptoms([]);
    setResult(null);
    setError("");
  };

  const handlePredict = async () => {
    if (!symptoms.length) {
      setError("Please add at least one symptom before predicting.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      const res = await API.post("/predict/disease", { symptoms });
      setResult(res.data);
    } catch (err) {
      setError("Prediction failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <h2>Disease Prediction</h2>
        <p className="muted">
          Add symptoms one by one to let the model infer possible
          conditions.
        </p>

        <div className="chip-input">
          <input
            value={input}
            placeholder="e.g. fever, headache, fatigue"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addSymptom();
              }
            }}
          />
          <button type="button" className="btn btn-secondary" onClick={addSymptom}>
            Add symptom
          </button>
        </div>

        {symptoms.length > 0 && (
          <ul className="chips">
            {symptoms.map((s, i) => (
              <li key={i} className="chip">
                <span>{s}</span>
                <button type="button" onClick={() => removeSymptom(i)}>
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
          {symptoms.length > 0 && (
            <p className="muted small">
              {symptoms.length} symptom{symptoms.length > 1 ? "s" : ""} added
            </p>
          )}

          <div className="hero-actions" style={{ marginTop: "1rem" }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={handlePredict}
              disabled={loading}
            >
              {loading ? "Predicting..." : "Predict"}
            </button>
            {symptoms.length > 0 && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={clearSymptoms}
              >
                Clear symptoms
              </button>
            )}
          </div>

          {error && (
            <p className="muted small" style={{ marginTop: "0.5rem" }}>
              {error}
            </p>
          )}

          {result && (
            <div className="result">
              <h3>Prediction Result</h3>
              {result.status === "success" && result.data ? (
                <>
                  <p>
                    <strong>Most likely condition:</strong> {result.data.prediction}
                  </p>
                  {Array.isArray(result.data.top3) && (
                    <p className="muted small">
                      Other possible conditions: {result.data.top3.join(", ")}
                    </p>
                  )}
                  {Array.isArray(result.data.used_symptoms) && (
                    <p className="muted small">
                      Symptoms considered: {result.data.used_symptoms.join(", ")}
                    </p>
                  )}
                </>
              ) : (
                <p className="muted small">
                  {result.message || "No valid symptoms provided."}
                </p>
              )}
            </div>
          )}
      </div>
    </div>
  );
}