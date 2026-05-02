import { useState } from "react";
import { useTranslation } from "react-i18next";
import API from "../services/api";
import { RiskGaugeChart } from "../components/PredictionCharts";

export default function Heart() {
  const { t } = useTranslation();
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
      setError(t("Please fill in all fields before predicting."));
      return;
    }

    try {
      setLoading(true);
      setError("");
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
            {t("Heart Disease Risk Assessment")}
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {t("Fill in your clinical information to assess heart disease risk.")}
          </p>

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Age")}
                </label>
                <input
                  name="Age"
                  type="number"
                  placeholder="60"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Age")}
                  min="20"
                  max="100"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Sex")}
                </label>
                <select
                  name="Sex"
                  onChange={handleChange}
                  defaultValue=""
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Sex")}
                >
                  <option value="" disabled>{t("Select")}</option>
                  <option value="M">{t("Male")}</option>
                  <option value="F">{t("Female")}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Chest Pain Type")}
                </label>
                <select
                  name="ChestPainType"
                  onChange={handleChange}
                  defaultValue=""
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Chest Pain Type")}
                >
                  <option value="" disabled>{t("Select")}</option>
                  <option value="TA">{t("Typical angina (TA)")}</option>
                  <option value="ATA">{t("Atypical angina (ATA)")}</option>
                  <option value="NAP">{t("Non-anginal pain (NAP)")}</option>
                  <option value="ASY">{t("Asymptomatic (ASY)")}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Resting Blood Pressure")}
                </label>
                <input
                  name="RestingBP"
                  type="number"
                  placeholder="160"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Resting Blood Pressure")}
                  min="80"
                  max="200"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Cholesterol")}
                </label>
                <input
                  name="Cholesterol"
                  type="number"
                  placeholder="300"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Cholesterol")}
                  min="100"
                  max="600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Fasting Blood Sugar")}
                </label>
                <select
                  name="FastingBS"
                  onChange={handleChange}
                  defaultValue="0"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Fasting Blood Sugar")}
                >
                  <option value="0">{t("No (0)")}</option>
                  <option value="1">{t("Yes (1)")}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Resting ECG")}
                </label>
                <select
                  name="RestingECG"
                  onChange={handleChange}
                  defaultValue=""
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Resting ECG")}
                >
                  <option value="" disabled>{t("Select")}</option>
                  <option value="Normal">{t("Normal")}</option>
                  <option value="ST">{t("ST")}</option>
                  <option value="LVH">{t("LVH")}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Max Heart Rate")}
                </label>
                <input
                  name="MaxHR"
                  type="number"
                  placeholder="110"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Max Heart Rate")}
                  min="60"
                  max="202"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Exercise Angina")}
                </label>
                <select
                  name="ExerciseAngina"
                  onChange={handleChange}
                  defaultValue=""
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Exercise Angina")}
                >
                  <option value="" disabled>{t("Select")}</option>
                  <option value="N">{t("No (N)")}</option>
                  <option value="Y">{t("Yes (Y)")}</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("Oldpeak")}
                </label>
                <input
                  name="Oldpeak"
                  type="number"
                  step="0.1"
                  placeholder="3.5"
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("Oldpeak")}
                  min="0"
                  max="6.2"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t("ST Slope")}
                </label>
                <select
                  name="ST_Slope"
                  onChange={handleChange}
                  defaultValue=""
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                  aria-label={t("ST Slope")}
                >
                  <option value="" disabled>{t("Select")}</option>
                  <option value="Up">{t("Up")}</option>
                  <option value="Flat">{t("Flat")}</option>
                  <option value="Down">{t("Down")}</option>
                </select>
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
              riskLevel={result.data.risk === "High Risk" ? t("High Risk") : t("Low Risk")}
              probability={Math.round(result.data.probability * 100)}
            />

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
                {t("Detailed Results")}
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{t("Risk Level")}</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    result.data.risk === "High Risk"
                      ? "bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200"
                      : "bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200"
                  }`}>
                    {result.data.risk === "High Risk" ? t("High Risk") : t("Low Risk")}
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
                      result.data.risk === "High Risk" ? "bg-red-500" : "bg-green-500"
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