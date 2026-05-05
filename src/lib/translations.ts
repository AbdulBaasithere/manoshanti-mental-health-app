
export type Language = 'en' | 'hi' | 'ta' | 'te' | 'bn' | 'mr';

export const translations = {
  en: {
    welcome: "Welcome to ManoShanti",
    tagline: "Your path to inner peace",
    getStarted: "Get Started",
    selectLanguage: "Select Language",
    otpPrompt: "Enter your mobile number to receive OTP",
    continue: "Continue",
    anonymous: "Stay Anonymous",
    anonymousHint: "We won't ask for your real name",
    moodCheck: "How are you feeling today?",
    streak: "Streak",
    aiChat: "AI Companion",
    therapy: "Find Therapy",
    dashboard: "Dashboard",
    settings: "Settings",
    subscription: "Subscriptions",
    plans: "Choose Your Plan",
    bookSession: "Book a Session",
    specializations: "Specializations",
    languages: "Languages",
    asyncTherapy: "Async Chat",
    videoSession: "Video Session"
  },
  hi: {
    welcome: "मनोशांति में आपका स्वागत है",
    tagline: "आंतरिक शांति का आपका मार्ग",
    getStarted: "शुरू करें",
    selectLanguage: "भाषा चुनें",
    otpPrompt: "OTP प्राप्त करने के लिए अपना मोबाइल नंबर दर्ज करें",
    continue: "आगे बढ़ें",
    anonymous: "गुमनाम रहें",
    anonymousHint: "हम आपका असली नाम नहीं पूछेंगे",
    moodCheck: "आज आप कैसा महसूस कर रहे हैं?",
    streak: "लगातार दिन",
    aiChat: "AI साथी",
    therapy: "थेरेपी खोजें",
    dashboard: "डैशबोर्ड",
    settings: "सेटिंग्स",
    subscription: "सब्सक्रिप्शन",
    plans: "अपनी योजना चुनें",
    bookSession: "सत्र बुक करें",
    specializations: "विशेषज्ञता",
    languages: "भाषाएं",
    asyncTherapy: "असिंक चैट",
    videoSession: "वीडियो सत्र"
  },
  // Add other languages following the same pattern
  ta: { welcome: "மனோசாந்திக்கு வரவேற்கிறோம்", tagline: "உங்கள் உள் அமைதிக்கான பாதை", getStarted: "தொடங்கவும்", selectLanguage: "மொழியைத் தேர்ந்தெடுக்கவும்", continue: "தொடரவும்" },
  te: { welcome: "మనోశాంతికి స్వాగతం", tagline: "మీ అంతర్గత శాంతికి మార్గం", getStarted: "ప్రారంభించండి", selectLanguage: "భాషను ఎంచుకోండి", continue: "కొనసాగించండి" },
  bn: { welcome: "মনোশান্তিতে আপনাকে স্বাগতম", tagline: "আপনার অভ্যন্তরীণ শান্তির পথ", getStarted: "শুরু করুন", selectLanguage: "ভাষা নির্বাচন করুন", continue: "চালিয়ে যান" },
  mr: { welcome: "मनोशांतीमध्ये आपले स्वागत आहे", tagline: "तुमच्या आंतरिक शांततेचा मार्ग", getStarted: "सुरू करा", selectLanguage: "भाषा निवडा", continue: "चालू ठेवा" }
};

export type TranslationKey = keyof typeof translations.en;

export function t(lang: Language, key: TranslationKey): string {
  return (translations[lang] as any)[key] || translations.en[key];
}
