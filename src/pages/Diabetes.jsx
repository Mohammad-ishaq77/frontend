import { useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../services/api";
import { RiskGaugeChart } from "../components/PredictionCharts";

export default function Diabetes() {
  const { t } = useTranslation();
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
  const [error, setError] = useState("");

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
      setError(t("Please fill in all fields before predicting."));
      return;
    }

    try {
      setLoading(true);
      setError("");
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
      setError(t("Prediction failed. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Form Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            {t("Diabetes Risk Assessment")}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {t("Provide your health indicators to assess diabetes risk.")}
          </p>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Pregnancies")}
                </label>
                <input
                  name="Pregnancies"
                  type="number"
                  placeholder="0"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Pregnancies")}
                  min="0"
                  max="17"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Glucose")}
                </label>
                <input
                  name="Glucose"
                  type="number"
                  placeholder="120"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Glucose")}
                  min="0"
                  max="200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Blood Pressure")}
                </label>
                <input
                  name="BloodPressure"
                  type="number"
                  placeholder="70"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Blood Pressure")}
                  min="0"
                  max="122"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Skin Thickness")}
                </label>
                <input
                  name="SkinThickness"
                  type="number"
                  placeholder="20"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Skin Thickness")}
                  min="0"
                  max="100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Insulin")}
                </label>
                <input
                  name="Insulin"
                  type="number"
                  placeholder="80"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Insulin")}
                  min="0"
                  max="900"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("BMI")}
                </label>
                <input
                  name="BMI"
                  type="number"
                  step="0.1"
                  placeholder="26.5"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("BMI")}
                  min="10"
                  max="70"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Diabetes Pedigree Function")}
                </label>
                <input
                  name="DiabetesPedigreeFunction"
                  type="number"
                  step="0.01"
                  placeholder="0.5"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Diabetes Pedigree Function")}
                  min="0"
                  max="2.5"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Age")}
                </label>
                <input
                  name="Age"
                  type="number"
                  placeholder="35"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Age")}
                  min="20"
                  max="100"
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={loading}
              >
                {loading ? t("Predicting...") : t("Predict")}
              </button>
            </div>

            {error && (
              <p className="text-red-600 dark:text-red-400 text-sm" role="alert">
                {error}
              </p>
            )}
          </form>
        </div>

        {/* Results Section */}
        {result && result.status === "success" && result.data && (
          <div className="space-y-6">
            <RiskGaugeChart
              riskLevel={result.data.result === "Diabetic" ? t("Diabetic") : t("Non-Diabetic")}
              probability={Math.round(result.data.probability * 100)}
            />

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                {t("Detailed Results")}
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{t("Result")}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    result.data.result === "Diabetic"
                      ? "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200"
                      : "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200"
                  }`}>
                    {result.data.result === "Diabetic" ? t("Diabetic") : t("Non-Diabetic")}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{t("Probability")}</span>
                  <span className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {(result.data.probability * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${
                      result.data.result === "Diabetic" ? "bg-red-500" : "bg-green-500"
                    }`}
                    style={{ width: `${Math.min(result.data.probability * 100, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}