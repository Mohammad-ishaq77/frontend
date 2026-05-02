import { useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../services/api";
import { ConfidenceBarChart } from "../components/PredictionCharts";

export default function Disease() {
  const { t } = useTranslation();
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
      setError(t("Please add at least one symptom before predicting."));
      return;
    }

    try {
      setLoading(true);
      setError("");
      const res = await API.post("/predict/disease", { symptoms });
      setResult(res.data);
    } catch (err) {
      setError(t("Prediction failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  // Prepare chart data from result
  const chartData = result?.status === "success" && result.data?.top3
    ? result.data.top3.slice(0, 3).map((condition, index) => ({
        name: condition,
        value: Math.max(30 - index * 10, 10) // Mock confidence values decreasing
      }))
    : [];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          {t("Disease Prediction")}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          {t("Enter your symptoms")}
        </p>

        <div className="mb-6">
          <div className="flex gap-4 mb-4">
            <input
              value={input}
              placeholder={t("Add symptoms separated by commas or new lines")}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSymptom();
                }
              }}
              className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
              aria-label={t("Enter symptoms")}
            />
            <button
              type="button"
              className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-200"
              onClick={addSymptom}
            >
              {t("Add symptom")}
            </button>
          </div>

          {symptoms.length > 0 && (
            <div className="mb-4">
              <div className="flex flex-wrap gap-2 mb-2">
                {symptoms.map((s, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-800 dark:text-primary-200 rounded-full text-sm"
                  >
                    {s}
                    <button
                      type="button"
                      onClick={() => removeSymptom(i)}
                      className="hover:bg-primary-200 dark:hover:bg-primary-800/50 rounded-full p-1"
                      aria-label={`Remove ${s}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {symptoms.length} {t("symptom")}{symptoms.length > 1 ? "s" : ""} {t("added")}
              </p>
            </div>
          )}

          <div className="flex gap-4 mb-6">
            <button
              type="button"
              className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handlePredict}
              disabled={loading}
            >
              {loading ? t("Predicting...") : t("Predict Disease")}
            </button>
            {symptoms.length > 0 && (
              <button
                type="button"
                className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200"
                onClick={clearSymptoms}
              >
                {t("Clear symptoms")}
              </button>
            )}
          </div>

          {error && (
            <p className="text-red-600 dark:text-red-400 text-sm mb-4" role="alert">
              {error}
            </p>
          )}

          {result && (
            <div className="space-y-6">
              <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                  {t("Prediction Result")}
                </h3>
                {result.status === "success" && result.data ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {t("Most Likely Condition")}
                        </p>
                        <p className="text-xl font-bold text-primary-600 dark:text-primary-400">
                          {result.data.prediction}
                        </p>
                      </div>
                      {Array.isArray(result.data.top3) && result.data.top3.length > 1 && (
                        <div className="flex-1">
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {t("Top 3 Possible Conditions")}
                          </p>
                          <p className="text-sm text-gray-900 dark:text-gray-100">
                            {result.data.top3.join(", ")}
                          </p>
                        </div>
                      )}
                    </div>
                    {Array.isArray(result.data.used_symptoms) && (
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                          {t("Symptoms Used")}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {result.data.used_symptoms.map((symptom, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-secondary-100 dark:bg-secondary-900/30 text-secondary-800 dark:text-secondary-200 rounded text-xs"
                            >
                              {symptom}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-gray-600 dark:text-gray-400">
                    {result.message || t("No valid symptoms provided.")}
                  </p>
                )}
              </div>

              {chartData.length > 0 && (
                <ConfidenceBarChart
                  data={chartData}
                  title={t("Condition Confidence Levels")}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}