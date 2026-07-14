import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "create_account": "Create your account",
      "subtitle": "Start tracking your leads in minutes",
      "full_name": "Full Name",
      "email": "Email",
      "password": "Password",
      "signup_btn": "Sign Up",
      "already_account": "Already have an account?",
      "login_link": "Log in"
    }
  },
  hi: {
    translation: {
      "create_account": "अपना अकाउंट बनाएं",
      "subtitle": "कुछ ही मिनटों में अपनी लीड्स को ट्रैक करना शुरू करें",
      "full_name": "पूरा नाम",
      "email": "ईमेल",
      "password": "पासवर्ड",
      "signup_btn": "साइन अप करें",
      "already_account": "क्या आपके पास पहले से अकाउंट है?",
      "login_link": "लॉग इन करें"
    }
  },
  mr: {
    translation: {
      "create_account": "तुमचे खाते तयार करा",
      "subtitle": "काही मिनिटांत तुमच्या लीड्स ट्रॅक करणे सुरू करा",
      "full_name": "पूर्ण नाव",
      "email": "ईमेल",
      "password": "पासवर्ड",
      "signup_btn": "साइन अप करा",
      "already_account": "तुमचे आधीच खाते आहे का?",
      "login_link": "लॉग इन करा"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en', // default language
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;