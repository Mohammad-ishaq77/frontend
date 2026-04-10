import { useEffect, useState } from "react";
import API from "../services/api";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/predict/history")
      .then((res) => setHistory(res.data))
      .catch(() => alert("Failed to load history"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="page">
      <div className="card">
        <h2>Prediction History</h2>

        {loading && <p className="muted">Loading...</p>}
        {!loading && history.length === 0 && <p className="muted">No data yet.</p>}

        <div className="history-list">
          {history.map((item, i) => (
            <div key={i} className="history-card">
              <div className="history-header">
                <span className="badge">{item.type}</span>
                {item.createdAt && (
                  <span className="muted small">
                    {new Date(item.createdAt).toLocaleString()}
                  </span>
                )}
              </div>
              {item.type === "disease" && item.result && (
                <>
                  {item.result.status === "success" && item.result.data ? (
                    <>
                      <p>
                        <strong>Prediction:</strong> {item.result.data.prediction}
                      </p>
                      {Array.isArray(item.result.data.top3) && (
                        <p className="muted small">
                          Top matches: {item.result.data.top3.join(", ")}
                        </p>
                      )}
                      {Array.isArray(item.result.data.used_symptoms) && (
                        <p className="muted small">
                          Symptoms: {item.result.data.used_symptoms.join(", ")}
                        </p>
                      )}
                    </>
                  ) : (
                    <p className="muted small">
                      {item.result.message || "No valid symptoms provided"}
                    </p>
                  )}
                </>
              )}

              {item.type === "heart" && item.result && item.result.status === "success" && (
                <>
                  <div className="risk-summary">
                    <span
                      className={`risk-pill ${
                        item.result.data?.risk === "High Risk" ? "risk-high" : "risk-low"
                      }`}
                    >
                      {item.result.data?.risk}
                    </span>
                    {typeof item.result.data?.probability === "number" && (
                      <span className="risk-probability">
                        {(item.result.data.probability * 100).toFixed(1)}% probability
                      </span>
                    )}
                  </div>
                  {typeof item.result.data?.probability === "number" && (
                    <div className="risk-bar">
                      <div
                        className="risk-bar-fill"
                        style={{
                          width: `${Math.min(
                            item.result.data.probability * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                  )}
                </>
              )}

              {item.type === "diabetes" && item.result && item.result.status === "success" && (
                <>
                  <div className="risk-summary">
                    <span
                      className={`risk-pill ${
                        item.result.data?.result === "Diabetic" ? "risk-high" : "risk-low"
                      }`}
                    >
                      {item.result.data?.result}
                    </span>
                    {typeof item.result.data?.probability === "number" && (
                      <span className="risk-probability">
                        {(item.result.data.probability * 100).toFixed(1)}% probability
                      </span>
                    )}
                  </div>
                  {typeof item.result.data?.probability === "number" && (
                    <div className="risk-bar">
                      <div
                        className="risk-bar-fill"
                        style={{
                          width: `${Math.min(
                            item.result.data.probability * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                  )}
                </>
              )}

              {(!item.result || !["disease", "heart", "diabetes"].includes(item.type)) && (
                <pre>{JSON.stringify(item.result, null, 2)}</pre>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}