import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translation resources
const resources = {
  en: {
    translation: {
      // Navigation
      "Dashboard": "Dashboard",
      "Disease": "Disease",
      "Heart": "Heart",
      "Diabetes": "Diabetes",
      "History": "History",
      "Logout": "Logout",

      // Authentication
      "Login": "Login",
      "Signup": "Sign Up",
      "Email": "Email",
      "Password": "Password",
      "Confirm Password": "Confirm Password",
      "Name": "Name",
      "Don't have an account?": "Don't have an account?",
      "Already have an account?": "Already have an account?",

      // Dashboard
      "Welcome to AI Health Assistant": "Welcome to AI Health Assistant",
      "Your trusted AI-powered health companion": "Your trusted AI-powered health companion",
      "Get instant disease predictions using advanced AI": "Get instant disease predictions using advanced AI",

      // Disease Prediction
      "Disease Prediction": "Disease Prediction",
      "Enter your symptoms": "Enter your symptoms",
      "Add symptoms separated by commas or new lines": "Add symptoms separated by commas or new lines",
      "Predict Disease": "Predict Disease",
      "Most Likely Condition": "Most Likely Condition",
      "Top 3 Possible Conditions": "Top 3 Possible Conditions",
      "Symptoms Used": "Symptoms Used",

      // Heart Prediction
      "Heart Disease Risk Assessment": "Heart Disease Risk Assessment",
      "Age": "Age",
      "Sex": "Sex",
      "Male": "Male",
      "Female": "Female",
      "Chest Pain Type": "Chest Pain Type",
      "Resting Blood Pressure": "Resting Blood Pressure",
      "Cholesterol": "Cholesterol",
      "Fasting Blood Sugar": "Fasting Blood Sugar",
      "Resting ECG": "Resting ECG",
      "Max Heart Rate": "Max Heart Rate",
      "Exercise Angina": "Exercise Angina",
      "Oldpeak": "Oldpeak",
      "ST Slope": "ST Slope",
      "High Risk": "High Risk",
      "Low Risk": "Low Risk",

      // Diabetes Prediction
      "Diabetes Risk Assessment": "Diabetes Risk Assessment",
      "Pregnancies": "Pregnancies",
      "Glucose": "Glucose",
      "Blood Pressure": "Blood Pressure",
      "Skin Thickness": "Skin Thickness",
      "Insulin": "Insulin",
      "BMI": "BMI",
      "Diabetes Pedigree Function": "Diabetes Pedigree Function",
      "Diabetic": "Diabetic",
      "Non-Diabetic": "Non-Diabetic",

      // History
      "Prediction History": "Prediction History",
      "No predictions found": "No predictions found",
      "Date": "Date",
      "Type": "Type",
      "Result": "Result",

      // Common
      "Submit": "Submit",
      "Loading": "Loading",
      "Error": "Error",
      "Success": "Success",
      "Cancel": "Cancel",
      "Save": "Save",
      "Delete": "Delete",

      // Footer
      "AI Health Assistant": "AI Health Assistant",
      "This is an AI-powered tool for educational purposes only": "This is an AI-powered tool for educational purposes only",
      "Not a substitute for professional medical advice": "Not a substitute for professional medical advice",
      "Consult healthcare professionals for medical decisions": "Consult healthcare professionals for medical decisions"
    }
  },
  hi: {
    translation: {
      // Navigation
      "Dashboard": "डैशबोर्ड",
      "Disease": "रोग",
      "Heart": "दिल",
      "Diabetes": "मधुमेह",
      "History": "इतिहास",
      "Logout": "लॉग आउट",

      // Authentication
      "Login": "लॉग इन",
      "Signup": "साइन अप",
      "Email": "ईमेल",
      "Password": "पासवर्ड",
      "Confirm Password": "पासवर्ड की पुष्टि करें",
      "Name": "नाम",
      "Don't have an account?": "खाता नहीं है?",
      "Already have an account?": "पहले से खाता है?",

      // Dashboard
      "Welcome to AI Health Assistant": "AI स्वास्थ्य सहायक में आपका स्वागत है",
      "Your trusted AI-powered health companion": "आपका विश्वसनीय AI-संचालित स्वास्थ्य साथी",
      "Get instant disease predictions using advanced AI": "उन्नत AI का उपयोग करके तत्काल रोग भविष्यवाणी प्राप्त करें",

      // Disease Prediction
      "Disease Prediction": "रोग भविष्यवाणी",
      "Enter your symptoms": "अपनी लक्षण दर्ज करें",
      "Add symptoms separated by commas or new lines": "अल्पविराम या नई पंक्तियों से अलग किए गए लक्षण जोड़ें",
      "Predict Disease": "रोग की भविष्यवाणी करें",
      "Most Likely Condition": "सबसे संभावित स्थिति",
      "Top 3 Possible Conditions": "शीर्ष 3 संभावित स्थितियां",
      "Symptoms Used": "उपयोग किए गए लक्षण",

      // Heart Prediction
      "Heart Disease Risk Assessment": "दिल की बीमारी जोखिम मूल्यांकन",
      "Age": "आयु",
      "Sex": "लिंग",
      "Male": "पुरुष",
      "Female": "महिला",
      "Chest Pain Type": "छाती दर्द का प्रकार",
      "Resting Blood Pressure": "विश्राम रक्तचाप",
      "Cholesterol": "कोलेस्ट्रॉल",
      "Fasting Blood Sugar": "उपवास रक्त शर्करा",
      "Resting ECG": "विश्राम ECG",
      "Max Heart Rate": "अधिकतम दिल की दर",
      "Exercise Angina": "व्यायाम एंजाइना",
      "Oldpeak": "ओल्डपीक",
      "ST Slope": "ST ढलान",
      "High Risk": "उच्च जोखिम",
      "Low Risk": "कम जोखिम",

      // Diabetes Prediction
      "Diabetes Risk Assessment": "मधुमेह जोखिम मूल्यांकन",
      "Pregnancies": "गर्भधारण",
      "Glucose": "ग्लूकोज",
      "Blood Pressure": "रक्तचाप",
      "Skin Thickness": "त्वचा की मोटाई",
      "Insulin": "इंसुलिन",
      "BMI": "बीएमआई",
      "Diabetes Pedigree Function": "मधुमेह वंशानुक्रम फ़ंक्शन",
      "Diabetic": "मधुमेह रोगी",
      "Non-Diabetic": "गैर-मधुमेह रोगी",

      // History
      "Prediction History": "भविष्यवाणी इतिहास",
      "No predictions found": "कोई भविष्यवाणी नहीं मिली",
      "Date": "तारीख",
      "Type": "प्रकार",
      "Result": "परिणाम",

      // Common
      "Submit": "सबमिट करें",
      "Loading": "लोड हो रहा है",
      "Error": "त्रुटि",
      "Success": "सफलता",
      "Cancel": "रद्द करें",
      "Save": "सेव करें",
      "Delete": "मिटाएं",

      // Footer
      "AI Health Assistant": "AI स्वास्थ्य सहायक",
      "This is an AI-powered tool for educational purposes only": "यह केवल शैक्षिक उद्देश्यों के लिए एक AI-संचालित उपकरण है",
      "Not a substitute for professional medical advice": "पेशेवर चिकित्सा सलाह का विकल्प नहीं",
      "Consult healthcare professionals for medical decisions": "चिकित्सा निर्णयों के लिए स्वास्थ्य पेशेवरों से परामर्श करें"
    }
  },
  es: {
    translation: {
      // Navigation
      "Dashboard": "Panel de Control",
      "Disease": "Enfermedad",
      "Heart": "Corazón",
      "Diabetes": "Diabetes",
      "History": "Historial",
      "Logout": "Cerrar Sesión",

      // Authentication
      "Login": "Iniciar Sesión",
      "Signup": "Registrarse",
      "Email": "Correo Electrónico",
      "Password": "Contraseña",
      "Confirm Password": "Confirmar Contraseña",
      "Name": "Nombre",
      "Don't have an account?": "¿No tienes una cuenta?",
      "Already have an account?": "¿Ya tienes una cuenta?",

      // Dashboard
      "Welcome to AI Health Assistant": "Bienvenido a AI Health Assistant",
      "Your trusted AI-powered health companion": "Tu compañero de salud confiable impulsado por IA",
      "Get instant disease predictions using advanced AI": "Obtén predicciones instantáneas de enfermedades usando IA avanzada",

      // Disease Prediction
      "Disease Prediction": "Predicción de Enfermedades",
      "Enter your symptoms": "Ingresa tus síntomas",
      "Add symptoms separated by commas or new lines": "Agrega síntomas separados por comas o nuevas líneas",
      "Predict Disease": "Predecir Enfermedad",
      "Most Likely Condition": "Condición Más Probable",
      "Top 3 Possible Conditions": "Top 3 Condiciones Posibles",
      "Symptoms Used": "Síntomas Utilizados",

      // Heart Prediction
      "Heart Disease Risk Assessment": "Evaluación de Riesgo de Enfermedad Cardíaca",
      "Age": "Edad",
      "Sex": "Sexo",
      "Male": "Masculino",
      "Female": "Femenino",
      "Chest Pain Type": "Tipo de Dolor en el Pecho",
      "Resting Blood Pressure": "Presión Arterial en Reposo",
      "Cholesterol": "Colesterol",
      "Fasting Blood Sugar": "Azúcar en Sangre en Ayunas",
      "Resting ECG": "ECG en Reposo",
      "Max Heart Rate": "Frecuencia Cardíaca Máxima",
      "Exercise Angina": "Angina por Ejercicio",
      "Oldpeak": "Oldpeak",
      "ST Slope": "Pendiente ST",
      "High Risk": "Alto Riesgo",
      "Low Risk": "Bajo Riesgo",

      // Diabetes Prediction
      "Diabetes Risk Assessment": "Evaluación de Riesgo de Diabetes",
      "Pregnancies": "Embarazos",
      "Glucose": "Glucosa",
      "Blood Pressure": "Presión Arterial",
      "Skin Thickness": "Grosor de la Piel",
      "Insulin": "Insulina",
      "BMI": "IMC",
      "Diabetes Pedigree Function": "Función de Pedigrí de Diabetes",
      "Diabetic": "Diabético",
      "Non-Diabetic": "No Diabético",

      // History
      "Prediction History": "Historial de Predicciones",
      "No predictions found": "No se encontraron predicciones",
      "Date": "Fecha",
      "Type": "Tipo",
      "Result": "Resultado",

      // Common
      "Submit": "Enviar",
      "Loading": "Cargando",
      "Error": "Error",
      "Success": "Éxito",
      "Cancel": "Cancelar",
      "Save": "Guardar",
      "Delete": "Eliminar",

      // Footer
      "AI Health Assistant": "Asistente de Salud IA",
      "This is an AI-powered tool for educational purposes only": "Esta es una herramienta impulsada por IA solo para fines educativos",
      "Not a substitute for professional medical advice": "No es un sustituto del consejo médico profesional",
      "Consult healthcare professionals for medical decisions": "Consulta a profesionales de la salud para decisiones médicas"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'en', // Default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React already escapes values
    },
  });

export default i18n;