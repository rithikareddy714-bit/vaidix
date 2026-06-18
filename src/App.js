// ============================================================
// VaidiX — India's AI Health OS
// Main Application Component (App.jsx)
// Built with React + Hooks. No external UI library needed.
// ============================================================

import { useState, useRef, useEffect } from "react";
import "./App.css";

// ─────────────────────────────────────────────────────────────
// SECTION 1: TRANSLATIONS (i18n)
// All UI text is stored here, keyed by BCP-47 language codes.
// This allows the entire app to switch language without any
// re-render of logic — just a language state change at the top.
// Supports: English, Hindi, Telugu, Tamil, Bengali, Marathi, Kannada
// ─────────────────────────────────────────────────────────────
const T = {
  "en-IN": {
    tagline: "India's AI Health OS",
    systemOnline: "🇮🇳 VaidiX is Live — Voice Ready",
    heroTitle: "Speak. Be Heard.\nBe Healed.",
    heroSub: "For the 500 million Indians who never had a doctor in their language — VaidiX is here. Free. Always. In your voice.",
    nav: { home: "Dashboard", symptom: "Symptoms", prescription: "Prescription", hospital: "Hospitals", schemes: "Schemes" },
    langLabel: "Language",
    stats: [["10+", "Langs"], ["1B+", "Users"], ["Free", "Always"]],
    features: [
      { icon: "🎤", title: "Voice Symptom Checker", desc: "Speak in your language — Hindi, Telugu, Tamil, Bengali. AI listens, asks smart questions, guides you.", tag: "LIVE", tagColor: "#22c55e", open: "Open →", soon: "Coming soon" },
      { icon: "💊", title: "Prescription Reader", desc: "Snap a photo of any doctor's prescription. VaidiX explains every medicine in simple words.", tag: "WEEK 3", tagColor: "#f59e0b", open: "Open →", soon: "Coming soon" },
      { icon: "🏥", title: "Find Hospital", desc: "Locate the nearest government hospitals, PHCs, and free clinics using your GPS location.", tag: "WEEK 3", tagColor: "#f59e0b", open: "Open →", soon: "Coming soon" },
      { icon: "📋", title: "Government Schemes", desc: "Check eligibility for Aarogyasri, Ayushman Bharat, PM-JAY and 40+ state health programs.", tag: "WEEK 4", tagColor: "#8b5cf6", open: "Open →", soon: "Coming soon" },
    ],
    aiCore: "VaidiX AI Core",
    aiCoreSub: "Voice • Multilingual • Health",
    heartbeatLabel: "Live Heartbeat Monitor",
    voiceProcessing: "🎤 Voice Processing",
    voiceLangs: "10+ Languages",
    voiceActive: "● Active",
    liveQueries: "⚡ Live Queries",
    startBtn: "🎤 Start Symptom Check →",
    symptomTitle: "Symptom Checker",
    symptomSub: "Speak your symptoms in your language. VaidiX will understand and guide you.",
    tapToSpeak: "Tap to speak",
    listening: "🔴 Listening... tap to stop",
    analyzing: "⏳ Analyzing symptoms...",
    youSaid: "You Said",
    vaidixSays: "⚕️ VaidiX Says",
    emptyState: "Press the microphone and describe how you're feeling. Your conversation will appear here.",
    liveActivity: [
      { lang: "Telugu", msg: "బుఖార్ మరియు తలనొప్పి...", time: "2s ago" },
      { lang: "Hindi", msg: "सुबह से सीने में दर्द...", time: "18s ago" },
      { lang: "Tamil", msg: "குழந்தைக்கு தடிப்புகள்...", time: "1m ago" },
    ],
    comingSoon: {
      prescription: { title: "Prescription Reader", icon: "💊", desc: "Upload a doctor's prescription photo and VaidiX will explain each medicine in your language — simple and clear." },
      hospital: { title: "Find Hospital", icon: "🏥", desc: "VaidiX will find the nearest government hospitals, PHCs, and free clinics based on your GPS location." },
      schemes: { title: "Health Schemes", icon: "📋", desc: "Find out which government health schemes like Aarogyasri and Ayushman Bharat you qualify for." },
    },
    inDev: "🚧 In Development",
  },
  "hi-IN": {
    tagline: "भारत का AI स्वास्थ्य OS",
    systemOnline: "🇮🇳 VaidiX लाइव है — वॉयस तैयार",
    heroTitle: "बोलो। सुने जाओ।\nठीक हो जाओ।",
    heroSub: "उन 50 करोड़ भारतीयों के लिए जिनके पास कभी उनकी भाषा में डॉक्टर नहीं था — VaidiX आ गया है। मुफ्त। हमेशा। आपकी आवाज़ में।",
    nav: { home: "डैशबोर्ड", symptom: "लक्षण", prescription: "पर्चा", hospital: "अस्पताल", schemes: "योजनाएं" },
    langLabel: "भाषा",
    stats: [["10+", "भाषाएं"], ["1B+", "उपयोगकर्ता"], ["मुफ्त", "हमेशा"]],
    features: [
      { icon: "🎤", title: "वॉयस लक्षण जांच", desc: "अपनी भाषा में बोलें — हिंदी, तेलुगु, तमिल, बंगाली। AI सुनता है, स्मार्ट सवाल पूछता है, मार्गदर्शन करता है।", tag: "लाइव", tagColor: "#22c55e", open: "खोलें →", soon: "जल्द आएगा" },
      { icon: "💊", title: "पर्चा पाठक", desc: "किसी भी डॉक्टर के पर्चे की फोटो लें। VaidiX हर दवाई को सरल शब्दों में समझाएगा।", tag: "सप्ताह 3", tagColor: "#f59e0b", open: "खोलें →", soon: "जल्द आएगा" },
      { icon: "🏥", title: "अस्पताल खोजें", desc: "अपनी GPS लोकेशन से नजदीकी सरकारी अस्पताल, PHC और मुफ्त क्लीनिक खोजें।", tag: "सप्ताह 3", tagColor: "#f59e0b", open: "खोलें →", soon: "जल्द आएगा" },
      { icon: "📋", title: "सरकारी योजनाएं", desc: "आरोग्यश्री, आयुष्मान भारत, PM-JAY और 40+ राज्य स्वास्थ्य कार्यक्रमों के लिए पात्रता जांचें।", tag: "सप्ताह 4", tagColor: "#8b5cf6", open: "खोलें →", soon: "जल्द आएगा" },
    ],
    aiCore: "VaidiX AI कोर",
    aiCoreSub: "वॉयस • बहुभाषी • स्वास्थ्य",
    heartbeatLabel: "लाइव हार्टबीट मॉनिटर",
    voiceProcessing: "🎤 वॉयस प्रोसेसिंग",
    voiceLangs: "10+ भाषाएं",
    voiceActive: "● सक्रिय",
    liveQueries: "⚡ लाइव प्रश्न",
    startBtn: "🎤 लक्षण जांच शुरू करें →",
    symptomTitle: "लक्षण जांचकर्ता",
    symptomSub: "अपनी भाषा में लक्षण बोलें। VaidiX समझेगा और मार्गदर्शन करेगा।",
    tapToSpeak: "बोलने के लिए टैप करें",
    listening: "🔴 सुन रहा है... रोकने के लिए टैप करें",
    analyzing: "⏳ लक्षणों का विश्लेषण हो रहा है...",
    youSaid: "आपने कहा",
    vaidixSays: "⚕️ VaidiX कहता है",
    emptyState: "माइक्रोफ़ोन दबाएं और बताएं आप कैसा महसूस कर रहे हैं। आपकी बातचीत यहाँ दिखेगी।",
    liveActivity: [
      { lang: "తెలుగు", msg: "बुखार और सिरदर्द...", time: "2s पहले" },
      { lang: "हिंदी", msg: "सुबह से सीने में दर्द...", time: "18s पहले" },
      { lang: "தமிழ்", msg: "बच्चे के हाथ पर चकत्ते...", time: "1m पहले" },
    ],
    comingSoon: {
      prescription: { title: "पर्चा पाठक", icon: "💊", desc: "डॉक्टर के पर्चे की फोटो अपलोड करें और VaidiX हर दवाई को आपकी भाषा में सरल और स्पष्ट रूप से समझाएगा।" },
      hospital: { title: "अस्पताल खोजें", icon: "🏥", desc: "VaidiX आपकी GPS लोकेशन के आधार पर नजदीकी सरकारी अस्पताल, PHC और मुफ्त क्लीनिक खोजेगा।" },
      schemes: { title: "स्वास्थ्य योजनाएं", icon: "📋", desc: "जानें कि आप आरोग्यश्री और आयुष्मान भारत जैसी सरकारी स्वास्थ्य योजनाओं के लिए पात्र हैं या नहीं।" },
    },
    inDev: "🚧 विकास में",
  },
  "te-IN": {
    tagline: "భారత్ AI ఆరోగ్య OS",
    systemOnline: "🇮🇳 VaidiX లైవ్‌లో ఉంది — వాయిస్ సిద్ధం",
    heroTitle: "మాట్లాడండి। వినబడండి।\nనయమవ్వండి.",
    heroSub: "తమ భాషలో ఎప్పుడూ డాక్టర్ లేని 50 కోట్ల భారతీయుల కోసం — VaidiX వచ్చింది. ఉచితం. ఎల్లప్పుడూ. మీ గొంతులో.",
    nav: { home: "డాష్‌బోర్డ్", symptom: "లక్షణాలు", prescription: "ప్రిస్క్రిప్షన్", hospital: "ఆసుపత్రులు", schemes: "పథకాలు" },
    langLabel: "భాష",
    stats: [["10+", "భాషలు"], ["1B+", "వినియోగదారులు"], ["ఉచితం", "ఎల్లప్పుడూ"]],
    features: [
      { icon: "🎤", title: "వాయిస్ లక్షణ పరీక్షకం", desc: "మీ భాషలో మాట్లాడండి — హిందీ, తెలుగు, తమిళం, బెంగాలీ. AI వింటుంది, తెలివైన ప్రశ్నలు అడుగుతుంది, మార్గనిర్దేశం చేస్తుంది.", tag: "లైవ్", tagColor: "#22c55e", open: "తెరవండి →", soon: "త్వరలో వస్తుంది" },
      { icon: "💊", title: "ప్రిస్క్రిప్షన్ రీడర్", desc: "ఏ డాక్టర్ ప్రిస్క్రిప్షన్ ఫోటో అయినా తీయండి. VaidiX ప్రతి మందును సులభంగా వివరిస్తుంది.", tag: "వారం 3", tagColor: "#f59e0b", open: "తెరవండి →", soon: "త్వరలో వస్తుంది" },
      { icon: "🏥", title: "ఆసుపత్రి కనుగొనండి", desc: "మీ GPS ద్వారా సమీప ప్రభుత్వ ఆసుపత్రులు, PHCలు మరియు ఉచిత క్లినిక్‌లను కనుగొనండి.", tag: "వారం 3", tagColor: "#f59e0b", open: "తెరవండి →", soon: "త్వరలో వస్తుంది" },
      { icon: "📋", title: "ప్రభుత్వ పథకాలు", desc: "ఆరోగ్యశ్రీ, ఆయుష్మాన్ భారత్, PM-JAY మరియు 40+ రాష్ట్ర ఆరోగ్య కార్యక్రమాలకు అర్హతను తనిఖీ చేయండి.", tag: "వారం 4", tagColor: "#8b5cf6", open: "తెరవండి →", soon: "త్వరలో వస్తుంది" },
    ],
    aiCore: "VaidiX AI కోర్",
    aiCoreSub: "వాయిస్ • బహుభాషా • ఆరోగ్యం",
    heartbeatLabel: "లైవ్ హార్ట్‌బీట్ మానిటర్",
    voiceProcessing: "🎤 వాయిస్ ప్రాసెసింగ్",
    voiceLangs: "10+ భాషలు",
    voiceActive: "● చురుకుగా ఉంది",
    liveQueries: "⚡ లైవ్ ప్రశ్నలు",
    startBtn: "🎤 లక్షణ పరీక్ష ప్రారంభించండి →",
    symptomTitle: "లక్షణ పరీక్షకం",
    symptomSub: "మీ భాషలో లక్షణాలు చెప్పండి. VaidiX అర్థం చేసుకుని మార్గనిర్దేశం చేస్తుంది.",
    tapToSpeak: "మాట్లాడటానికి నొక్కండి",
    listening: "🔴 వింటోంది... ఆపడానికి నొక్కండి",
    analyzing: "⏳ లక్షణాలు విశ్లేషిస్తోంది...",
    youSaid: "మీరు చెప్పారు",
    vaidixSays: "⚕️ VaidiX చెప్తోంది",
    emptyState: "మైక్రోఫోన్ నొక్కి మీకు ఎలా అనిపిస్తుందో వివరించండి. మీ సంభాషణ ఇక్కడ కనిపిస్తుంది.",
    liveActivity: [
      { lang: "తెలుగు", msg: "జ్వరం మరియు తలనొప్పి...", time: "2s క్రితం" },
      { lang: "हिंदी", msg: "ఉదయం నుండి రొమ్ము నొప్పి...", time: "18s క్రితం" },
      { lang: "தமிழ்", msg: "పిల్లాడికి చేతులపై దద్దుర్లు...", time: "1m క్రితం" },
    ],
    comingSoon: {
      prescription: { title: "ప్రిస్క్రిప్షన్ రీడర్", icon: "💊", desc: "డాక్టర్ ప్రిస్క్రిప్షన్ ఫోటో అప్‌లోడ్ చేయండి, VaidiX ప్రతి మందును మీ భాషలో స్పష్టంగా వివరిస్తుంది." },
      hospital: { title: "ఆసుపత్రి కనుగొనండి", icon: "🏥", desc: "VaidiX మీ GPS ఆధారంగా సమీప ప్రభుత్వ ఆసుపత్రులు, PHCలు మరియు ఉచిత క్లినిక్‌లను కనుగొంటుంది." },
      schemes: { title: "ఆరోగ్య పథకాలు", icon: "📋", desc: "ఆరోగ్యశ్రీ మరియు ఆయుష్మాన్ భారత్ వంటి ప్రభుత్వ ఆరోగ్య పథకాలకు మీరు అర్హులో తెలుసుకోండి." },
    },
    inDev: "🚧 అభివృద్ధిలో ఉంది",
  },
  "ta-IN": {
    tagline: "இந்தியாவின் AI சுகாதார OS",
    systemOnline: "🇮🇳 VaidiX நேரலையில் உள்ளது — குரல் தயார்",
    heroTitle: "பேசுங்கள். கேட்கப்படுங்கள்.\nகுணமடையுங்கள்.",
    heroSub: "தங்கள் மொழியில் ஒருபோதும் மருத்துவர் இல்லாத 50 கோடி இந்தியர்களுக்காக — VaidiX வந்துவிட்டது. இலவசம். எப்போதும். உங்கள் குரலில்.",
    nav: { home: "டாஷ்போர்டு", symptom: "அறிகுறிகள்", prescription: "மருந்துச்சீட்டு", hospital: "மருத்துவமனைகள்", schemes: "திட்டங்கள்" },
    langLabel: "மொழி",
    stats: [["10+", "மொழிகள்"], ["1B+", "பயனர்கள்"], ["இலவசம்", "எப்போதும்"]],
    features: [
      { icon: "🎤", title: "குரல் அறிகுறி சோதனை", desc: "உங்கள் மொழியில் பேசுங்கள் — இந்தி, தெலுங்கு, தமிழ், வங்காளம். AI கேட்கும், சிறந்த கேள்விகளை கேட்கும், வழிகாட்டும்.", tag: "நேரலை", tagColor: "#22c55e", open: "திற →", soon: "விரைவில் வரும்" },
      { icon: "💊", title: "மருந்துச்சீட்டு வாசகர்", desc: "எந்த மருத்துவரின் மருந்துச்சீட்டின் புகைப்படமும் எடுங்கள். VaidiX ஒவ்வொரு மருந்தையும் எளிய வார்த்தைகளில் விளக்கும்.", tag: "வாரம் 3", tagColor: "#f59e0b", open: "திற →", soon: "விரைவில் வரும்" },
      { icon: "🏥", title: "மருத்துவமனை கண்டறி", desc: "உங்கள் GPS மூலம் அருகிலுள்ள அரசு மருத்துவமனைகள், PHCகள் மற்றும் இலவச கிளினிக்குகளை கண்டறியுங்கள்.", tag: "வாரம் 3", tagColor: "#f59e0b", open: "திற →", soon: "விரைவில் வரும்" },
      { icon: "📋", title: "அரசு திட்டங்கள்", desc: "ஆரோக்கியஸ்ரீ, ஆயுஷ்மான் பாரத், PM-JAY மற்றும் 40+ மாநில சுகாதார திட்டங்களுக்கான தகுதியை சரிபாருங்கள்.", tag: "வாரம் 4", tagColor: "#8b5cf6", open: "திற →", soon: "விரைவில் வரும்" },
    ],
    aiCore: "VaidiX AI மையம்",
    aiCoreSub: "குரல் • பன்மொழி • சுகாதாரம்",
    heartbeatLabel: "நேரலை இதயத்துடிப்பு கண்காணிப்பு",
    voiceProcessing: "🎤 குரல் செயலாக்கம்",
    voiceLangs: "10+ மொழிகள்",
    voiceActive: "● செயலில் உள்ளது",
    liveQueries: "⚡ நேரலை கேள்விகள்",
    startBtn: "🎤 அறிகுறி சோதனை தொடங்கு →",
    symptomTitle: "அறிகுறி சோதனையாளர்",
    symptomSub: "உங்கள் மொழியில் அறிகுறிகளை சொல்லுங்கள். VaidiX புரிந்துகொண்டு வழிகாட்டும்.",
    tapToSpeak: "பேச தட்டவும்",
    listening: "🔴 கேட்கிறது... நிறுத்த தட்டவும்",
    analyzing: "⏳ அறிகுறிகளை பகுப்பாய்வு செய்கிறது...",
    youSaid: "நீங்கள் சொன்னது",
    vaidixSays: "⚕️ VaidiX கூறுகிறது",
    emptyState: "மைக்ரோஃபோனை அழுத்தி உங்களுக்கு எப்படி இருக்கிறது என்று விவரியுங்கள். உரையாடல் இங்கே தோன்றும்.",
    liveActivity: [
      { lang: "తెలుగు", msg: "காய்ச்சல் மற்றும் தலைவலி...", time: "2s முன்பு" },
      { lang: "हिंदी", msg: "காலை முதல் நெஞ்சு வலி...", time: "18s முன்பு" },
      { lang: "தமிழ்", msg: "குழந்தைக்கு கைகளில் தடிப்பு...", time: "1m முன்பு" },
    ],
    comingSoon: {
      prescription: { title: "மருந்துச்சீட்டு வாசகர்", icon: "💊", desc: "மருத்துவரின் மருந்துச்சீட்டின் புகைப்படத்தை பதிவேற்றுங்கள், VaidiX ஒவ்வொரு மருந்தையும் உங்கள் மொழியில் தெளிவாக விளக்கும்." },
      hospital: { title: "மருத்துவமனை கண்டறி", icon: "🏥", desc: "VaidiX உங்கள் GPS அடிப்படையில் அருகிலுள்ள அரசு மருத்துவமனைகள், PHCகள் மற்றும் இலவச கிளினிக்குகளை கண்டறியும்." },
      schemes: { title: "சுகாதார திட்டங்கள்", icon: "📋", desc: "ஆரோக்கியஸ்ரீ மற்றும் ஆயுஷ்மான் பாரத் போன்ற அரசு சுகாதார திட்டங்களுக்கு நீங்கள் தகுதியுடையீர்களா என்று அறிந்துகொள்ளுங்கள்." },
    },
    inDev: "🚧 வளர்ச்சியில் உள்ளது",
  },
  "bn-IN": {
    tagline: "ভারতের AI স্বাস্থ্য OS",
    systemOnline: "🇮🇳 VaidiX লাইভ — ভয়েস প্রস্তুত",
    heroTitle: "বলুন। শোনা যান।\nসুস্থ হয়ে উঠুন।",
    heroSub: "সেই ৫০ কোটি ভারতীয়দের জন্য যাদের কখনো তাদের ভাষায় ডাক্তার ছিল না — VaidiX এসে গেছে। বিনামূল্যে। সবসময়। আপনার কণ্ঠে।",
    nav: { home: "ড্যাশবোর্ড", symptom: "উপসর্গ", prescription: "প্রেসক্রিপশন", hospital: "হাসপাতাল", schemes: "প্রকল্প" },
    langLabel: "ভাষা",
    stats: [["১০+", "ভাষা"], ["১বি+", "ব্যবহারকারী"], ["বিনামূল্যে", "সবসময়"]],
    features: [
      { icon: "🎤", title: "ভয়েস উপসর্গ পরীক্ষক", desc: "আপনার ভাষায় বলুন — হিন্দি, তেলুগু, তামিল, বাংলা। AI শোনে, স্মার্ট প্রশ্ন করে, গাইড করে।", tag: "লাইভ", tagColor: "#22c55e", open: "খুলুন →", soon: "শীঘ্রই আসছে" },
      { icon: "💊", title: "প্রেসক্রিপশন রিডার", desc: "যেকোনো ডাক্তারের প্রেসক্রিপশনের ছবি তুলুন। VaidiX প্রতিটি ওষুধ সহজ ভাষায় ব্যাখ্যা করবে।", tag: "সপ্তাহ ৩", tagColor: "#f59e0b", open: "খুলুন →", soon: "শীঘ্রই আসছে" },
      { icon: "🏥", title: "হাসপাতাল খুঁজুন", desc: "আপনার GPS ব্যবহার করে নিকটস্থ সরকারি হাসপাতাল, PHC এবং বিনামূল্যের ক্লিনিক খুঁজুন।", tag: "সপ্তাহ ৩", tagColor: "#f59e0b", open: "খুলুন →", soon: "শীঘ্রই আসছে" },
      { icon: "📋", title: "সরকারি প্রকল্প", desc: "আরোগ্যশ্রী, আয়ুষ্মান ভারত, PM-JAY এবং ৪০+ রাজ্য স্বাস্থ্য কার্যক্রমের যোগ্যতা যাচাই করুন।", tag: "সপ্তাহ ৪", tagColor: "#8b5cf6", open: "খুলুন →", soon: "শীঘ্রই আসছে" },
    ],
    aiCore: "VaidiX AI কোর",
    aiCoreSub: "ভয়েস • বহুভাষিক • স্বাস্থ্য",
    heartbeatLabel: "লাইভ হার্টবিট মনিটর",
    voiceProcessing: "🎤 ভয়েস প্রসেসিং",
    voiceLangs: "১০+ ভাষা",
    voiceActive: "● সক্রিয়",
    liveQueries: "⚡ লাইভ প্রশ্নসমূহ",
    startBtn: "🎤 উপসর্গ পরীক্ষা শুরু করুন →",
    symptomTitle: "উপসর্গ পরীক্ষক",
    symptomSub: "আপনার ভাষায় উপসর্গ বলুন। VaidiX বুঝবে এবং গাইড করবে।",
    tapToSpeak: "বলতে ট্যাপ করুন",
    listening: "🔴 শুনছে... থামাতে ট্যাপ করুন",
    analyzing: "⏳ উপসর্গ বিশ্লেষণ হচ্ছে...",
    youSaid: "আপনি বললেন",
    vaidixSays: "⚕️ VaidiX বলছে",
    emptyState: "মাইক্রোফোন চাপুন এবং আপনার অনুভূতি বর্ণনা করুন। আপনার কথোপকথন এখানে দেখাবে।",
    liveActivity: [
      { lang: "తెలుగు", msg: "জ্বর এবং মাথাব্যথা...", time: "2s আগে" },
      { lang: "हिंदी", msg: "সকাল থেকে বুকে ব্যথা...", time: "18s আগে" },
      { lang: "தமிழ்", msg: "শিশুর হাতে ফুসকুড়ি...", time: "1m আগে" },
    ],
    comingSoon: {
      prescription: { title: "প্রেসক্রিপশন রিডার", icon: "💊", desc: "ডাক্তারের প্রেসক্রিপশনের ছবি আপলোড করুন, VaidiX প্রতিটি ওষুধ আপনার ভাষায় স্পষ্টভাবে ব্যাখ্যা করবে।" },
      hospital: { title: "হাসপাতাল খুঁজুন", icon: "🏥", desc: "VaidiX আপনার GPS এর উপর ভিত্তি করে নিকটস্থ সরকারি হাসপাতাল, PHC এবং বিনামূল্যের ক্লিনিক খুঁজে দেবে।" },
      schemes: { title: "স্বাস্থ্য প্রকল্প", icon: "📋", desc: "আরোগ্যশ্রী এবং আয়ুষ্মান ভারতের মতো সরকারি স্বাস্থ্য প্রকল্পের জন্য আপনি যোগ্য কিনা জানুন।" },
    },
    inDev: "🚧 উন্নয়নাধীন",
  },
  "mr-IN": {
    tagline: "भारताचा AI आरोग्य OS",
    systemOnline: "🇮🇳 VaidiX लाइव्ह आहे — व्हॉइस तयार",
    heroTitle: "बोला. ऐकले जा.\nबरे व्हा.",
    heroSub: "त्या ५० कोटी भारतीयांसाठी ज्यांना त्यांच्या भाषेत कधीच डॉक्टर नव्हते — VaidiX आले आहे. मोफत. नेहमी. तुमच्या आवाजात.",
    nav: { home: "डॅशबोर्ड", symptom: "लक्षणे", prescription: "प्रिस्क्रिप्शन", hospital: "रुग्णालये", schemes: "योजना" },
    langLabel: "भाषा",
    stats: [["१०+", "भाषा"], ["१बी+", "वापरकर्ते"], ["मोफत", "नेहमी"]],
    features: [
      { icon: "🎤", title: "व्हॉइस लक्षण तपासनीस", desc: "तुमच्या भाषेत बोला — हिंदी, तेलुगू, तमिळ, बंगाली. AI ऐकतो, हुशार प्रश्न विचारतो, मार्गदर्शन करतो.", tag: "लाइव्ह", tagColor: "#22c55e", open: "उघडा →", soon: "लवकरच येणार" },
      { icon: "💊", title: "प्रिस्क्रिप्शन वाचक", desc: "कोणत्याही डॉक्टरच्या प्रिस्क्रिप्शनचा फोटो घ्या. VaidiX प्रत्येक औषध सोप्या भाषेत समजावून सांगेल.", tag: "आठवडा ३", tagColor: "#f59e0b", open: "उघडा →", soon: "लवकरच येणार" },
      { icon: "🏥", title: "रुग्णालय शोधा", desc: "तुमच्या GPS द्वारे जवळचे सरकारी रुग्णालय, PHC आणि मोफत दवाखाने शोधा.", tag: "आठवडा ३", tagColor: "#f59e0b", open: "उघडा →", soon: "लवकरच येणार" },
      { icon: "📋", title: "सरकारी योजना", desc: "आरोग्यश्री, आयुष्मान भारत, PM-JAY आणि ४०+ राज्य आरोग्य कार्यक्रमांची पात्रता तपासा.", tag: "आठवडा ४", tagColor: "#8b5cf6", open: "उघडा →", soon: "लवकरच येणार" },
    ],
    aiCore: "VaidiX AI कोर",
    aiCoreSub: "आवाज • बहुभाषिक • आरोग्य",
    heartbeatLabel: "लाइव्ह हार्टबीट मॉनिटर",
    voiceProcessing: "🎤 व्हॉइस प्रोसेसिंग",
    voiceLangs: "१०+ भाषा",
    voiceActive: "● सक्रिय",
    liveQueries: "⚡ लाइव्ह प्रश्न",
    startBtn: "🎤 लक्षण तपासणी सुरू करा →",
    symptomTitle: "लक्षण तपासनीस",
    symptomSub: "तुमच्या भाषेत लक्षणे सांगा. VaidiX समजेल आणि मार्गदर्शन करेल.",
    tapToSpeak: "बोलण्यासाठी टॅप करा",
    listening: "🔴 ऐकत आहे... थांबवण्यासाठी टॅप करा",
    analyzing: "⏳ लक्षणांचे विश्लेषण होत आहे...",
    youSaid: "तुम्ही म्हणालात",
    vaidixSays: "⚕️ VaidiX म्हणतो",
    emptyState: "मायक्रोफोन दाबा आणि तुम्हाला कसे वाटत आहे ते सांगा. तुमचे संभाषण येथे दिसेल.",
    liveActivity: [
      { lang: "తెలుగు", msg: "ताप आणि डोकेदुखी...", time: "2s पूर्वी" },
      { lang: "हिंदी", msg: "सकाळपासून छातीत दुखणे...", time: "18s पूर्वी" },
      { lang: "தமிழ்", msg: "मुलाच्या हातावर पुरळ...", time: "1m पूर्वी" },
    ],
    comingSoon: {
      prescription: { title: "प्रिस्क्रिप्शन वाचक", icon: "💊", desc: "डॉक्टरच्या प्रिस्क्रिप्शनचा फोटो अपलोड करा, VaidiX प्रत्येक औषध तुमच्या भाषेत स्पष्टपणे समजावून सांगेल." },
      hospital: { title: "रुग्णालय शोधा", icon: "🏥", desc: "VaidiX तुमच्या GPS आधारे जवळचे सरकारी रुग्णालय, PHC आणि मोफत दवाखाने शोधेल." },
      schemes: { title: "आरोग्य योजना", icon: "📋", desc: "आरोग्यश्री आणि आयुष्मान भारत सारख्या सरकारी आरोग्य योजनांसाठी तुम्ही पात्र आहात का ते जाणून घ्या." },
    },
    inDev: "🚧 विकासाधीन",
  },
  "kn-IN": {
    tagline: "ಭಾರತದ AI ಆರೋಗ್ಯ OS",
    systemOnline: "🇮🇳 VaidiX ಲೈವ್‌ನಲ್ಲಿದೆ — ವಾಯ್ಸ್ ಸಿದ್ಧ",
    heroTitle: "ಮಾತನಾಡಿ. ಕೇಳಿಸಿಕೊಳ್ಳಿ.\nಗುಣಮುಖರಾಗಿ.",
    heroSub: "ತಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಎಂದೂ ವೈದ್ಯರಿಲ್ಲದ 50 ಕೋಟಿ ಭಾರತೀಯರಿಗಾಗಿ — VaidiX ಬಂದಿದೆ. ಉಚಿತ. ಯಾವಾಗಲೂ. ನಿಮ್ಮ ಧ್ವನಿಯಲ್ಲಿ.",
    nav: { home: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", symptom: "ರೋಗಲಕ್ಷಣಗಳು", prescription: "ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್", hospital: "ಆಸ್ಪತ್ರೆಗಳು", schemes: "ಯೋಜನೆಗಳು" },
    langLabel: "ಭಾಷೆ",
    stats: [["೧೦+", "ಭಾಷೆಗಳು"], ["೧ಬಿ+", "ಬಳಕೆದಾರರು"], ["ಉಚಿತ", "ಯಾವಾಗಲೂ"]],
    features: [
      { icon: "🎤", title: "ವಾಯ್ಸ್ ರೋಗಲಕ್ಷಣ ಪರೀಕ್ಷಕ", desc: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಮಾತನಾಡಿ — ಹಿಂದಿ, ತೆಲುಗು, ತಮಿಳು, ಬಂಗಾಳಿ. AI ಕೇಳುತ್ತದೆ, ಸ್ಮಾರ್ಟ್ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳುತ್ತದೆ, ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ.", tag: "ಲೈವ್", tagColor: "#22c55e", open: "ತೆರೆಯಿರಿ →", soon: "ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ" },
      { icon: "💊", title: "ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ರೀಡರ್", desc: "ಯಾವುದೇ ವೈದ್ಯರ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಫೋಟೋ ತೆಗೆಯಿರಿ. VaidiX ಪ್ರತಿ ಔಷಧಿಯನ್ನು ಸರಳ ಮಾತುಗಳಲ್ಲಿ ವಿವರಿಸುತ್ತದೆ.", tag: "ವಾರ 3", tagColor: "#f59e0b", open: "ತೆರೆಯಿರಿ →", soon: "ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ" },
      { icon: "🏥", title: "ಆಸ್ಪತ್ರೆ ಹುಡುಕಿ", desc: "ನಿಮ್ಮ GPS ಮೂಲಕ ಹತ್ತಿರದ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳು, PHCಗಳು ಮತ್ತು ಉಚಿತ ಕ್ಲಿನಿಕ್‌ಗಳನ್ನು ಹುಡುಕಿ.", tag: "ವಾರ 3", tagColor: "#f59e0b", open: "ತೆರೆಯಿರಿ →", soon: "ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ" },
      { icon: "📋", title: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು", desc: "ಆರೋಗ್ಯಶ್ರೀ, ಆಯುಷ್ಮಾನ್ ಭಾರತ್, PM-JAY ಮತ್ತು ೪೦+ ರಾಜ್ಯ ಆರೋಗ್ಯ ಕಾರ್ಯಕ್ರಮಗಳಿಗೆ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ.", tag: "ವಾರ 4", tagColor: "#8b5cf6", open: "ತೆರೆಯಿರಿ →", soon: "ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ" },
    ],
    aiCore: "VaidiX AI ಕೋರ್",
    aiCoreSub: "ವಾಯ್ಸ್ • ಬಹುಭಾಷಾ • ಆರೋಗ್ಯ",
    heartbeatLabel: "ಲೈವ್ ಹಾರ್ಟ್‌ಬೀಟ್ ಮಾನಿಟರ್",
    voiceProcessing: "🎤 ವಾಯ್ಸ್ ಪ್ರಾಸೆಸಿಂಗ್",
    voiceLangs: "೧೦+ ಭಾಷೆಗಳು",
    voiceActive: "● ಸಕ್ರಿಯ",
    liveQueries: "⚡ ಲೈವ್ ಪ್ರಶ್ನೆಗಳು",
    startBtn: "🎤 ರೋಗಲಕ್ಷಣ ಪರೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ →",
    symptomTitle: "ರೋಗಲಕ್ಷಣ ಪರೀಕ್ಷಕ",
    symptomSub: "ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ರೋಗಲಕ್ಷಣಗಳನ್ನು ಹೇಳಿ. VaidiX ಅರ್ಥಮಾಡಿಕೊಂಡು ಮಾರ್ಗದರ್ಶನ ನೀಡುತ್ತದೆ.",
    tapToSpeak: "ಮಾತನಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    listening: "🔴 ಕೇಳುತ್ತಿದೆ... ನಿಲ್ಲಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    analyzing: "⏳ ರೋಗಲಕ್ಷಣಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    youSaid: "ನೀವು ಹೇಳಿದ್ದು",
    vaidixSays: "⚕️ VaidiX ಹೇಳುತ್ತದೆ",
    emptyState: "ಮೈಕ್ರೋಫೋನ್ ಒತ್ತಿ ನಿಮಗೆ ಹೇಗೆ ಅನಿಸುತ್ತಿದೆ ಎಂದು ವಿವರಿಸಿ. ನಿಮ್ಮ ಸಂಭಾಷಣೆ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.",
    liveActivity: [
      { lang: "తెలుగు", msg: "ಜ್ವರ ಮತ್ತು ತಲೆನೋವು...", time: "2s ಹಿಂದೆ" },
      { lang: "हिंदी", msg: "ಬೆಳಿಗ್ಗೆಯಿಂದ ಎದೆನೋವು...", time: "18s ಹಿಂದೆ" },
      { lang: "தமிழ்", msg: "ಮಗುವಿನ ಕೈಗಳ ಮೇಲೆ ದದ್ದು...", time: "1m ಹಿಂದೆ" },
    ],
    comingSoon: {
      prescription: { title: "ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ರೀಡರ್", icon: "💊", desc: "ವೈದ್ಯರ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, VaidiX ಪ್ರತಿ ಔಷಧಿಯನ್ನು ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಸ್ಪಷ್ಟವಾಗಿ ವಿವರಿಸುತ್ತದೆ." },
      hospital: { title: "ಆಸ್ಪತ್ರೆ ಹುಡುಕಿ", icon: "🏥", desc: "VaidiX ನಿಮ್ಮ GPS ಆಧಾರದಲ್ಲಿ ಹತ್ತಿರದ ಸರ್ಕಾರಿ ಆಸ್ಪತ್ರೆಗಳು, PHCಗಳು ಮತ್ತು ಉಚಿತ ಕ್ಲಿನಿಕ್‌ಗಳನ್ನು ಹುಡುಕುತ್ತದೆ." },
      schemes: { title: "ಆರೋಗ್ಯ ಯೋಜನೆಗಳು", icon: "📋", desc: "ಆರೋಗ್ಯಶ್ರೀ ಮತ್ತು ಆಯುಷ್ಮಾನ್ ಭಾರತ್‌ನಂತಹ ಸರ್ಕಾರಿ ಆರೋಗ್ಯ ಯೋಜನೆಗಳಿಗೆ ನೀವು ಅರ್ಹರೇ ಎಂದು ತಿಳಿಯಿರಿ." },
    },
    inDev: "🚧 ಅಭಿವೃದ್ಧಿಯಲ್ಲಿದೆ",
  },
  "gu-IN": {
    tagline: "ભારતનો AI આરોગ્ય OS",
    systemOnline: "🇮🇳 VaidiX લાઇવ છે — વૉઇસ તૈયાર",
    heroTitle: "બોલો. સાંભળો.\nસ્વસ્થ થાઓ.",
    heroSub: "તે 50 કરોડ ભારતીયો માટે જેમને ક્યારેય તેમની ભાષામાં ડૉક્ટર નહોતા — VaidiX આવી ગયું છે. મફત. હંમેશા. તમારા અવાજમાં.",
    nav: { home: "ડેશબોર્ડ", symptom: "લક્ષણો", prescription: "પ્રિસ્ક્રિપ્શન", hospital: "હોસ્પિટલ", schemes: "યોજનાઓ" },
    langLabel: "ભાષા",
    stats: [["10+", "ભાષાઓ"], ["1B+", "વપરાશકર્તાઓ"], ["મફત", "હંમેશા"]],
    features: [
      { icon: "🎤", title: "વૉઇસ લક્ષણ તપાસ", desc: "તમારી ભાષામાં બોલો — હિન્દી, તેલુગુ, તમિળ, બંગાળી. AI સાંભળે છે, સ્માર્ટ પ્રશ્નો પૂછે છે, માર્ગદર્શન આપે છે.", tag: "લાઇવ", tagColor: "#22c55e", open: "ખોલો →", soon: "જલ્દી આવે છે" },
      { icon: "💊", title: "પ્રિસ્ક્રિપ્શન રીડર", desc: "કોઈ પણ ડૉક્ટરના પ્રિસ્ક્રિપ્શનનો ફોટો લો. VaidiX દરેક દવાઈ સરળ શબ્દોમાં સમજાવશે.", tag: "અઠવાડિયું 3", tagColor: "#f59e0b", open: "ખોલો →", soon: "જલ્દી આવે છે" },
      { icon: "🏥", title: "હોસ્પિટલ શોધો", desc: "તમારા GPS દ્વારા નજીકની સરકારી હોસ્પિટલ, PHC અને મફત ક્લિનિક શોધો.", tag: "અઠવાડિયું 3", tagColor: "#f59e0b", open: "ખોલો →", soon: "જલ્દી આવે છે" },
      { icon: "📋", title: "સરકારી યોજનાઓ", desc: "આરોગ્યશ્રી, આયુષ્માન ભારત, PM-JAY અને 40+ રાજ્ય આરોગ્ય કાર્યક્રમો માટે પાત્રતા તપાસો.", tag: "અઠવાડિયું 4", tagColor: "#8b5cf6", open: "ખોલો →", soon: "જલ્દી આવે છે" },
    ],
    aiCore: "VaidiX AI કોર", aiCoreSub: "વૉઇસ • બહુભાષી • આરોગ્ય",
    heartbeatLabel: "લાઇવ હાર્ટબીટ મૉનિટર",
    voiceProcessing: "🎤 વૉઇસ પ્રોસેસિંગ", voiceLangs: "10+ ભાષાઓ", voiceActive: "● સક્રિય", liveQueries: "⚡ લાઇવ પ્રશ્નો",
    startBtn: "🎤 લક્ષણ તપાસ શરૂ કરો →",
    symptomTitle: "લક્ષણ તપાસ", symptomSub: "તમારી ભાષામાં લક્ષણો બોલો. VaidiX સમજશે અને માર્ગદર્શન આપશે.",
    tapToSpeak: "બોલવા માટે ટૅપ કરો", listening: "🔴 સાંભળે છે... રોકવા ટૅપ કરો", analyzing: "⏳ લક્ષણોનું વિશ્લેષણ થઈ રહ્યું છે...",
    youSaid: "તમે કહ્યું", vaidixSays: "⚕️ VaidiX કહે છે",
    emptyState: "માઇક્રોફોન દબાવો અને તમને કેવું લાગે છે તે જણાવો. તમારી વાતચીત અહીં દેખાશે.",
    liveActivity: [{ lang: "తెలుగు", msg: "તાવ અને માથાનો દુખાવો...", time: "2s પહેલાં" }, { lang: "हिंदी", msg: "સવારથી છાતીમાં દુખાવો...", time: "18s પહેલાં" }, { lang: "தமிழ்", msg: "બાળકના હાથ પર ફોલ્લા...", time: "1m પહેલાં" }],
    comingSoon: {
      prescription: { title: "પ્રિસ્ક્રિપ્શન રીડર", icon: "💊", desc: "ડૉક્ટરના પ્રિસ્ક્રિપ્શનનો ફોટો અપલોડ કરો, VaidiX દરેક દવાઈ તમારી ભાષામાં સ્પષ્ટ રીતે સમજાવશે." },
      hospital: { title: "હોસ્પિટલ શોધો", icon: "🏥", desc: "VaidiX તમારા GPS આધારે નજીકની સરકારી હોસ્પિટલ, PHC અને મફત ક્લિનિક શોધશે." },
      schemes: { title: "આરોગ્ય યોજનાઓ", icon: "📋", desc: "આરોગ્યશ્રી અને આયુષ્માન ભારત જેવી સરકારી આરોગ્ય યોજનાઓ માટે તમે પાત્ર છો કે નહીં તે જાણો." },
    },
    inDev: "🚧 વિકાસ હેઠળ",
  },
  "ml-IN": {
    tagline: "ഭാരതത്തിന്റെ AI ആരോഗ്യ OS",
    systemOnline: "🇮🇳 VaidiX ലൈവ് ആണ് — വോയ്സ് റെഡി",
    heroTitle: "സംസാരിക്കൂ. കേൾക്കപ്പെടൂ.\nസുഖം പ്രാപിക്കൂ.",
    heroSub: "തങ്ങളുടെ ഭാഷയിൽ ഒരിക്കലും ഒരു ഡോക്ടർ ഇല്ലാതിരുന്ന 50 കോടി ഭാരതീയർക്കായി — VaidiX ഇവിടെ ഉണ്ട്. സൗജന്യം. എപ്പോഴും. നിങ്ങളുടെ ശബ്ദത്തിൽ.",
    nav: { home: "ഡാഷ്‌ബോർഡ്", symptom: "ലക്ഷണങ്ങൾ", prescription: "പ്രിസ്ക്രിപ്ഷൻ", hospital: "ആശുപത്രികൾ", schemes: "പദ്ധതികൾ" },
    langLabel: "ഭാഷ",
    stats: [["10+", "ഭാഷകൾ"], ["1B+", "ഉപയോക്താക്കൾ"], ["സൗജന്യം", "എപ്പോഴും"]],
    features: [
      { icon: "🎤", title: "വോയ്സ് ലക്ഷണ പരിശോധന", desc: "നിങ്ങളുടെ ഭാഷയിൽ സംസാരിക്കൂ — ഹിന്ദി, തെലുഗു, തമിഴ്, ബംഗാളി. AI കേൾക്കുന്നു, സ്മാർട്ട് ചോദ്യങ്ങൾ ചോദിക്കുന്നു, നയിക്കുന്നു.", tag: "ലൈവ്", tagColor: "#22c55e", open: "തുറക്കൂ →", soon: "ഉടൻ വരും" },
      { icon: "💊", title: "പ്രിസ്ക്രിപ്ഷൻ റീഡർ", desc: "ഏതെങ്കിലും ഡോക്ടറുടെ പ്രിസ്ക്രിപ്ഷന്റെ ഫോട്ടോ എടുക്കൂ. VaidiX ഓരോ മരുന്നും ലളിതമായ വാക്കുകളിൽ വിശദീകരിക്കും.", tag: "ആഴ്ച 3", tagColor: "#f59e0b", open: "തുറക്കൂ →", soon: "ഉടൻ വരും" },
      { icon: "🏥", title: "ആശുപത്രി കണ്ടെത്തൂ", desc: "നിങ്ങളുടെ GPS ഉപയോഗിച്ച് ഏറ്റവും അടുത്തുള്ള സർക്കാർ ആശുപത്രികൾ, PHC കൾ, സൗജന്യ ക്ലിനിക്കുകൾ കണ്ടെത്തൂ.", tag: "ആഴ്ച 3", tagColor: "#f59e0b", open: "തുറക്കൂ →", soon: "ഉടൻ വരും" },
      { icon: "📋", title: "സർക്കാർ പദ്ധതികൾ", desc: "ആരോഗ്യശ്രീ, ആയുഷ്മാൻ ഭാരത്, PM-JAY, 40+ സംസ്ഥാന ആരോഗ്യ പദ്ധതികൾക്കുള്ള യോഗ്യത പരിശോധിക്കൂ.", tag: "ആഴ്ച 4", tagColor: "#8b5cf6", open: "തുറക്കൂ →", soon: "ഉടൻ വരും" },
    ],
    aiCore: "VaidiX AI കോർ", aiCoreSub: "വോയ്സ് • ബഹുഭാഷ • ആരോഗ്യം",
    heartbeatLabel: "ലൈവ് ഹാർട്ട്ബീറ്റ് മോണിറ്റർ",
    voiceProcessing: "🎤 വോയ്സ് പ്രോസസ്സിംഗ്", voiceLangs: "10+ ഭാഷകൾ", voiceActive: "● സജീവം", liveQueries: "⚡ ലൈവ് ചോദ്യങ്ങൾ",
    startBtn: "🎤 ലക്ഷണ പരിശോധന ആരംഭിക്കൂ →",
    symptomTitle: "ലക്ഷണ പരിശോധക", symptomSub: "നിങ്ങളുടെ ഭാഷയിൽ ലക്ഷണങ്ങൾ പറയൂ. VaidiX മനസ്സിലാക്കി നയിക്കും.",
    tapToSpeak: "സംസാരിക്കാൻ ടാപ്പ് ചെയ്യൂ", listening: "🔴 കേൾക്കുന്നു... നിർത്താൻ ടാപ്പ് ചെയ്യൂ", analyzing: "⏳ ലക്ഷണങ്ങൾ വിശകലനം ചെയ്യുന്നു...",
    youSaid: "നിങ്ങൾ പറഞ്ഞത്", vaidixSays: "⚕️ VaidiX പറയുന്നു",
    emptyState: "മൈക്രോഫോൺ അമർത്തി നിങ്ങൾക്ക് എങ്ങനെ തോന്നുന്നുവെന്ന് വിവരിക്കൂ. നിങ്ങളുടെ സംഭാഷണം ഇവിടെ കാണും.",
    liveActivity: [{ lang: "తెలుగు", msg: "പനിയും തലവേദനയും...", time: "2s മുമ്പ്" }, { lang: "हिंदी", msg: "രാവിലെ മുതൽ നെഞ്ചുവേദന...", time: "18s മുമ്പ്" }, { lang: "தமிழ்", msg: "കുട്ടിയുടെ കൈകളിൽ തിണർപ്പ്...", time: "1m മുമ്പ്" }],
    comingSoon: {
      prescription: { title: "പ്രിസ്ക്രിപ്ഷൻ റീഡർ", icon: "💊", desc: "ഡോക്ടറുടെ പ്രിസ്ക്രിപ്ഷന്റെ ഫോട്ടോ അപ്‌ലോഡ് ചെയ്യൂ, VaidiX ഓരോ മരുന്നും നിങ്ങളുടെ ഭാഷയിൽ വ്യക്തമായി വിശദീകരിക്കും." },
      hospital: { title: "ആശുപത്രി കണ്ടെത്തൂ", icon: "🏥", desc: "VaidiX നിങ്ങളുടെ GPS അടിസ്ഥാനമാക്കി ഏറ്റവും അടുത്തുള്ള സർക്കാർ ആശുപത്രികൾ, PHC കൾ, സൗജന്യ ക്ലിനിക്കുകൾ കണ്ടെത്തും." },
      schemes: { title: "ആരോഗ്യ പദ്ധതികൾ", icon: "📋", desc: "ആരോഗ്യശ്രീ, ആയുഷ്മാൻ ഭാരത് തുടങ്ങിയ സർക്കാർ ആരോഗ്യ പദ്ധതികൾക്ക് നിങ്ങൾ അർഹരാണോ എന്ന് അറിയൂ." },
    },
    inDev: "🚧 വികസനത്തിലാണ്",
  },
  "pa-IN": {
    tagline: "ਭਾਰਤ ਦਾ AI ਸਿਹਤ OS",
    systemOnline: "🇮🇳 VaidiX ਲਾਈਵ ਹੈ — ਵੌਇਸ ਤਿਆਰ",
    heroTitle: "ਬੋਲੋ। ਸੁਣੇ ਜਾਓ।\nਠੀਕ ਹੋ ਜਾਓ।",
    heroSub: "ਉਨ੍ਹਾਂ 50 ਕਰੋੜ ਭਾਰਤੀਆਂ ਲਈ ਜਿਨ੍ਹਾਂ ਕੋਲ ਕਦੇ ਉਨ੍ਹਾਂ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਡਾਕਟਰ ਨਹੀਂ ਸੀ — VaidiX ਆ ਗਿਆ ਹੈ। ਮੁਫ਼ਤ। ਹਮੇਸ਼ਾ। ਤੁਹਾਡੀ ਆਵਾਜ਼ ਵਿੱਚ।",
    nav: { home: "ਡੈਸ਼ਬੋਰਡ", symptom: "ਲੱਛਣ", prescription: "ਪਰਚੀ", hospital: "ਹਸਪਤਾਲ", schemes: "ਯੋਜਨਾਵਾਂ" },
    langLabel: "ਭਾਸ਼ਾ",
    stats: [["10+", "ਭਾਸ਼ਾਵਾਂ"], ["1B+", "ਵਰਤੋਂਕਾਰ"], ["ਮੁਫ਼ਤ", "ਹਮੇਸ਼ਾ"]],
    features: [
      { icon: "🎤", title: "ਵੌਇਸ ਲੱਛਣ ਜਾਂਚ", desc: "ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਬੋਲੋ — ਹਿੰਦੀ, ਤੇਲਗੂ, ਤਮਿਲ, ਬੰਗਾਲੀ। AI ਸੁਣਦਾ ਹੈ, ਸਮਾਰਟ ਸਵਾਲ ਪੁੱਛਦਾ ਹੈ, ਮਾਰਗਦਰਸ਼ਨ ਕਰਦਾ ਹੈ।", tag: "ਲਾਈਵ", tagColor: "#22c55e", open: "ਖੋਲ੍ਹੋ →", soon: "ਜਲਦੀ ਆਵੇਗਾ" },
      { icon: "💊", title: "ਪਰਚੀ ਪਾਠਕ", desc: "ਕਿਸੇ ਵੀ ਡਾਕਟਰ ਦੀ ਪਰਚੀ ਦੀ ਫੋਟੋ ਲਓ। VaidiX ਹਰ ਦਵਾਈ ਨੂੰ ਸਰਲ ਸ਼ਬਦਾਂ ਵਿੱਚ ਸਮਝਾਵੇਗਾ।", tag: "ਹਫ਼ਤਾ 3", tagColor: "#f59e0b", open: "ਖੋਲ੍ਹੋ →", soon: "ਜਲਦੀ ਆਵੇਗਾ" },
      { icon: "🏥", title: "ਹਸਪਤਾਲ ਲੱਭੋ", desc: "ਆਪਣੇ GPS ਰਾਹੀਂ ਨਜ਼ਦੀਕੀ ਸਰਕਾਰੀ ਹਸਪਤਾਲ, PHC ਅਤੇ ਮੁਫ਼ਤ ਕਲੀਨਿਕ ਲੱਭੋ।", tag: "ਹਫ਼ਤਾ 3", tagColor: "#f59e0b", open: "ਖੋਲ੍ਹੋ →", soon: "ਜਲਦੀ ਆਵੇਗਾ" },
      { icon: "📋", title: "ਸਰਕਾਰੀ ਯੋਜਨਾਵਾਂ", desc: "ਆਰੋਗਿਆਸ਼੍ਰੀ, ਆਯੁਸ਼ਮਾਨ ਭਾਰਤ, PM-JAY ਅਤੇ 40+ ਰਾਜ ਸਿਹਤ ਪ੍ਰੋਗਰਾਮਾਂ ਲਈ ਯੋਗਤਾ ਜਾਂਚੋ।", tag: "ਹਫ਼ਤਾ 4", tagColor: "#8b5cf6", open: "ਖੋਲ੍ਹੋ →", soon: "ਜਲਦੀ ਆਵੇਗਾ" },
    ],
    aiCore: "VaidiX AI ਕੋਰ", aiCoreSub: "ਵੌਇਸ • ਬਹੁਭਾਸ਼ਾਈ • ਸਿਹਤ",
    heartbeatLabel: "ਲਾਈਵ ਹਾਰਟਬੀਟ ਮਾਨੀਟਰ",
    voiceProcessing: "🎤 ਵੌਇਸ ਪ੍ਰੋਸੈਸਿੰਗ", voiceLangs: "10+ ਭਾਸ਼ਾਵਾਂ", voiceActive: "● ਸਰਗਰਮ", liveQueries: "⚡ ਲਾਈਵ ਸਵਾਲ",
    startBtn: "🎤 ਲੱਛਣ ਜਾਂਚ ਸ਼ੁਰੂ ਕਰੋ →",
    symptomTitle: "ਲੱਛਣ ਜਾਂਚਕਰਤਾ", symptomSub: "ਆਪਣੀ ਭਾਸ਼ਾ ਵਿੱਚ ਲੱਛਣ ਦੱਸੋ। VaidiX ਸਮਝੇਗਾ ਅਤੇ ਮਾਰਗਦਰਸ਼ਨ ਕਰੇਗਾ।",
    tapToSpeak: "ਬੋਲਣ ਲਈ ਟੈਪ ਕਰੋ", listening: "🔴 ਸੁਣ ਰਿਹਾ ਹੈ... ਰੋਕਣ ਲਈ ਟੈਪ ਕਰੋ", analyzing: "⏳ ਲੱਛਣਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਹੋ ਰਿਹਾ ਹੈ...",
    youSaid: "ਤੁਸੀਂ ਕਿਹਾ", vaidixSays: "⚕️ VaidiX ਕਹਿੰਦਾ ਹੈ",
    emptyState: "ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਦਬਾਓ ਅਤੇ ਦੱਸੋ ਤੁਸੀਂ ਕਿਵੇਂ ਮਹਿਸੂਸ ਕਰ ਰਹੇ ਹੋ। ਤੁਹਾਡੀ ਗੱਲਬਾਤ ਇੱਥੇ ਦਿਖੇਗੀ।",
    liveActivity: [{ lang: "తెలుగు", msg: "ਬੁਖਾਰ ਅਤੇ ਸਿਰਦਰਦ...", time: "2s ਪਹਿਲਾਂ" }, { lang: "हिंदी", msg: "ਸਵੇਰ ਤੋਂ ਛਾਤੀ ਵਿੱਚ ਦਰਦ...", time: "18s ਪਹਿਲਾਂ" }, { lang: "தமிழ்", msg: "ਬੱਚੇ ਦੇ ਹੱਥਾਂ ਤੇ ਧੱਫੜ...", time: "1m ਪਹਿਲਾਂ" }],
    comingSoon: {
      prescription: { title: "ਪਰਚੀ ਪਾਠਕ", icon: "💊", desc: "ਡਾਕਟਰ ਦੀ ਪਰਚੀ ਦੀ ਫੋਟੋ ਅਪਲੋਡ ਕਰੋ, VaidiX ਹਰ ਦਵਾਈ ਨੂੰ ਤੁਹਾਡੀ ਭਾਸ਼ਾ ਵਿੱਚ ਸਪਸ਼ਟ ਰੂਪ ਵਿੱਚ ਸਮਝਾਵੇਗਾ।" },
      hospital: { title: "ਹਸਪਤਾਲ ਲੱਭੋ", icon: "🏥", desc: "VaidiX ਤੁਹਾਡੇ GPS ਦੇ ਆਧਾਰ ਤੇ ਨਜ਼ਦੀਕੀ ਸਰਕਾਰੀ ਹਸਪਤਾਲ, PHC ਅਤੇ ਮੁਫ਼ਤ ਕਲੀਨਿਕ ਲੱਭੇਗਾ।" },
      schemes: { title: "ਸਿਹਤ ਯੋਜਨਾਵਾਂ", icon: "📋", desc: "ਜਾਣੋ ਕਿ ਤੁਸੀਂ ਆਰੋਗਿਆਸ਼੍ਰੀ ਅਤੇ ਆਯੁਸ਼ਮਾਨ ਭਾਰਤ ਵਰਗੀਆਂ ਸਰਕਾਰੀ ਸਿਹਤ ਯੋਜਨਾਵਾਂ ਲਈ ਯੋਗ ਹੋ ਜਾਂ ਨਹੀਂ।" },
    },
    inDev: "🚧 ਵਿਕਾਸ ਅਧੀਨ",
  },
  "od-IN": {
    tagline: "ଭାରତର AI ସ୍ୱାସ୍ଥ୍ୟ OS",
    systemOnline: "🇮🇳 VaidiX ଲାଇଭ୍ ଅଛି — ଭଏସ୍ ପ୍ରସ୍ତୁତ",
    heroTitle: "କୁହ। ଶୁଣା ଯାଅ।\nସୁସ୍ଥ ହୁଅ।",
    heroSub: "ସେ 50 କୋଟି ଭାରତୀୟଙ୍କ ପାଇଁ ଯାଙ୍କ ଭାଷାରେ କେବେ ଡାକ୍ତର ନ ଥିଲେ — VaidiX ଆସିଛି। ମାଗଣା। ସର୍ବଦା। ଆପଣଙ୍କ ସ୍ୱରରେ।",
    nav: { home: "ଡ୍ୟାସବୋର୍ଡ", symptom: "ଲକ୍ଷଣ", prescription: "ପ୍ରେସକ୍ରିପସନ", hospital: "ଡାକ୍ତରଖାନା", schemes: "ଯୋଜନା" },
    langLabel: "ଭାଷା",
    stats: [["10+", "ଭାଷା"], ["1B+", "ଉପଯୋଗକର୍ତ୍ତା"], ["ମାଗଣା", "ସର୍ବଦା"]],
    features: [
      { icon: "🎤", title: "ଭଏସ୍ ଲକ୍ଷଣ ପରୀକ୍ଷା", desc: "ଆପଣଙ୍କ ଭାଷାରେ କୁହନ୍ତୁ — ହିନ୍ଦୀ, ତେଲୁଗୁ, ତମିଳ, ବଙ୍ଗାଳୀ। AI ଶୁଣେ, ସ୍ମାର୍ଟ ପ୍ରଶ୍ନ ପଚାରେ, ମାର୍ଗଦର୍ଶନ ଦିଏ।", tag: "ଲାଇଭ୍", tagColor: "#22c55e", open: "ଖୋଲନ୍ତୁ →", soon: "ଶୀଘ୍ର ଆସୁଛି" },
      { icon: "💊", title: "ପ୍ରେସକ୍ରିପସନ ରିଡର", desc: "ଯେ କୌଣସି ଡାକ୍ତରଙ୍କ ପ୍ରେସକ୍ରିପସନର ଫଟୋ ଉଠାନ୍ତୁ। VaidiX ପ୍ରତ୍ୟେକ ଔଷଧ ସରଳ ଭାଷାରେ ବୁଝାଇବ।", tag: "ସପ୍ତାହ 3", tagColor: "#f59e0b", open: "ଖୋଲନ୍ତୁ →", soon: "ଶୀଘ୍ର ଆସୁଛି" },
      { icon: "🏥", title: "ଡାକ୍ତରଖାନା ଖୋଜନ୍ତୁ", desc: "ଆପଣଙ୍କ GPS ମାଧ୍ୟମରେ ନିକଟତମ ସରକାରୀ ଡାକ୍ତରଖାନା, PHC ଓ ମାଗଣା କ୍ଲିନିକ୍ ଖୋଜନ୍ତୁ।", tag: "ସପ୍ତାହ 3", tagColor: "#f59e0b", open: "ଖୋଲନ୍ତୁ →", soon: "ଶୀଘ୍ର ଆସୁଛି" },
      { icon: "📋", title: "ସରକାରୀ ଯୋଜନା", desc: "ଆରୋଗ୍ୟଶ୍ରୀ, ଆୟୁଷ୍ମାନ ଭାରତ, PM-JAY ଓ 40+ ରାଜ୍ୟ ସ୍ୱାସ୍ଥ୍ୟ କାର୍ଯ୍ୟକ୍ରମ ପାଇଁ ଯୋଗ୍ୟତା ଯାଞ୍ଚ କରନ୍ତୁ।", tag: "ସପ୍ତାହ 4", tagColor: "#8b5cf6", open: "ଖୋଲନ୍ତୁ →", soon: "ଶୀଘ୍ର ଆସୁଛି" },
    ],
    aiCore: "VaidiX AI କୋର", aiCoreSub: "ଭଏସ୍ • ବହୁଭାଷୀ • ସ୍ୱାସ୍ଥ୍ୟ",
    heartbeatLabel: "ଲାଇଭ୍ ହାର୍ଟବିଟ୍ ମନିଟର",
    voiceProcessing: "🎤 ଭଏସ୍ ପ୍ରୋସେସିଂ", voiceLangs: "10+ ଭାଷା", voiceActive: "● ସକ୍ରିୟ", liveQueries: "⚡ ଲାଇଭ୍ ପ୍ରଶ୍ନ",
    startBtn: "🎤 ଲକ୍ଷଣ ପରୀକ୍ଷା ଆରମ୍ଭ କରନ୍ତୁ →",
    symptomTitle: "ଲକ୍ଷଣ ପରୀକ୍ଷକ", symptomSub: "ଆପଣଙ୍କ ଭାଷାରେ ଲକ୍ଷଣ କୁହନ୍ତୁ। VaidiX ବୁଝି ମାର୍ଗଦର୍ଶନ ଦେବ।",
    tapToSpeak: "କହିବାକୁ ଟ୍ୟାପ୍ କରନ୍ତୁ", listening: "🔴 ଶୁଣୁଛି... ଅଟକାଇବାକୁ ଟ୍ୟାପ୍ କରନ୍ତୁ", analyzing: "⏳ ଲକ୍ଷଣ ବିଶ୍ଳେଷଣ ହେଉଛି...",
    youSaid: "ଆପଣ କହିଲେ", vaidixSays: "⚕️ VaidiX କହୁଛି",
    emptyState: "ମାଇକ୍ରୋଫୋନ ଦବାନ୍ତୁ ଓ ଆପଣ କିପରି ଅନୁଭବ କରୁଛନ୍ତି ବର୍ଣ୍ଣନା କରନ୍ତୁ। ଆପଣଙ୍କ ବାର୍ତ୍ତାଳାପ ଏଠାରେ ଦେଖାଯିବ।",
    liveActivity: [{ lang: "తెలుగు", msg: "ଜ୍ୱର ଓ ମୁଣ୍ଡ ବ୍ୟଥା...", time: "2s ପୂର୍ବେ" }, { lang: "हिंदी", msg: "ସକାଳୁ ଛାତିରେ ଯନ୍ତ୍ରଣା...", time: "18s ପୂର୍ବେ" }, { lang: "தமிழ்", msg: "ପିଲାର ହାତରେ ଫୁସ୍କୁଡ଼ି...", time: "1m ପୂର୍ବେ" }],
    comingSoon: {
      prescription: { title: "ପ୍ରେସକ୍ରିପସନ ରିଡର", icon: "💊", desc: "ଡାକ୍ତରଙ୍କ ପ୍ରେସକ୍ରିପସନ ଫଟୋ ଅପଲୋଡ କରନ୍ତୁ, VaidiX ପ୍ରତ୍ୟେକ ଔଷଧ ଆପଣଙ୍କ ଭାଷାରେ ସ୍ପଷ୍ଟ ଭାବରେ ବୁଝାଇବ।" },
      hospital: { title: "ଡାକ୍ତରଖାନା ଖୋଜନ୍ତୁ", icon: "🏥", desc: "VaidiX ଆପଣଙ୍କ GPS ଆଧାରରେ ନିକଟତମ ସରକାରୀ ଡାକ୍ତରଖାନା, PHC ଓ ମାଗଣା କ୍ଲିନିକ୍ ଖୋଜିବ।" },
      schemes: { title: "ସ୍ୱାସ୍ଥ୍ୟ ଯୋଜନା", icon: "📋", desc: "ଆରୋଗ୍ୟଶ୍ରୀ ଓ ଆୟୁଷ୍ମାନ ଭାରତ ଭଳି ସରକାରୀ ସ୍ୱାସ୍ଥ୍ୟ ଯୋଜନା ପାଇଁ ଆପଣ ଯୋଗ୍ୟ କି ଜାଣନ୍ତୁ।" },
    },
    inDev: "🚧 ବିକାଶ ଅଧୀନ",
  },
  "as-IN": { tagline: "ভাৰতৰ AI স্বাস্থ্য OS", systemOnline: "🇮🇳 VaidiX Live", heroTitle: "Coming Soon\nঅসমীয়া", heroSub: "VaidiX is working on full Assamese support. Coming very soon!", nav: { home: "Home", symptom: "Symptoms", prescription: "Prescription", hospital: "Hospitals", schemes: "Schemes" }, langLabel: "Language", stats: [["10+", "Langs"], ["1B+", "Users"], ["Free", "Always"]], features: [], aiCore: "VaidiX AI Core", aiCoreSub: "Voice • Multilingual • Health", heartbeatLabel: "Live Heartbeat", voiceProcessing: "🎤 Voice Processing", voiceLangs: "10+ Languages", voiceActive: "● Active", liveQueries: "⚡ Live Queries", startBtn: "🎤 Start →", symptomTitle: "Symptoms", symptomSub: "Coming soon", tapToSpeak: "Tap to speak", listening: "🔴 Listening...", analyzing: "⏳ Analyzing...", youSaid: "You Said", vaidixSays: "⚕️ VaidiX Says", emptyState: "Press mic to start", liveActivity: [], comingSoon: { prescription: { title: "Prescription Reader", icon: "💊", desc: "Coming soon" }, hospital: { title: "Find Hospital", icon: "🏥", desc: "Coming soon" }, schemes: { title: "Health Schemes", icon: "📋", desc: "Coming soon" } }, inDev: "🚧 অসমীয়া সমৰ্থন আহিব" },
  "ks-IN": { tagline: "بھارت کا AI صحت OS", systemOnline: "🇮🇳 VaidiX Live", heroTitle: "Coming Soon\nکٲشُر", heroSub: "VaidiX is working on full Kashmiri support. Coming very soon!", nav: { home: "Home", symptom: "Symptoms", prescription: "Prescription", hospital: "Hospitals", schemes: "Schemes" }, langLabel: "Language", stats: [["10+", "Langs"], ["1B+", "Users"], ["Free", "Always"]], features: [], aiCore: "VaidiX AI Core", aiCoreSub: "Voice • Multilingual • Health", heartbeatLabel: "Live Heartbeat", voiceProcessing: "🎤 Voice Processing", voiceLangs: "10+ Languages", voiceActive: "● Active", liveQueries: "⚡ Live Queries", startBtn: "🎤 Start →", symptomTitle: "Symptoms", symptomSub: "Coming soon", tapToSpeak: "Tap to speak", listening: "🔴 Listening...", analyzing: "⏳ Analyzing...", youSaid: "You Said", vaidixSays: "⚕️ VaidiX Says", emptyState: "Press mic to start", liveActivity: [], comingSoon: { prescription: { title: "Prescription Reader", icon: "💊", desc: "Coming soon" }, hospital: { title: "Find Hospital", icon: "🏥", desc: "Coming soon" }, schemes: { title: "Health Schemes", icon: "📋", desc: "Coming soon" } }, inDev: "🚧 کٲشُر سپوٹ آنتھم" },
  "kok-IN": { tagline: "भारताचो AI आरोग्य OS", systemOnline: "🇮🇳 VaidiX Live", heroTitle: "Coming Soon\nकोंकणी", heroSub: "VaidiX is working on full Konkani support. Coming very soon!", nav: { home: "Home", symptom: "Symptoms", prescription: "Prescription", hospital: "Hospitals", schemes: "Schemes" }, langLabel: "Language", stats: [["10+", "Langs"], ["1B+", "Users"], ["Free", "Always"]], features: [], aiCore: "VaidiX AI Core", aiCoreSub: "Voice • Multilingual • Health", heartbeatLabel: "Live Heartbeat", voiceProcessing: "🎤 Voice Processing", voiceLangs: "10+ Languages", voiceActive: "● Active", liveQueries: "⚡ Live Queries", startBtn: "🎤 Start →", symptomTitle: "Symptoms", symptomSub: "Coming soon", tapToSpeak: "Tap to speak", listening: "🔴 Listening...", analyzing: "⏳ Analyzing...", youSaid: "You Said", vaidixSays: "⚕️ VaidiX Says", emptyState: "Press mic to start", liveActivity: [], comingSoon: { prescription: { title: "Prescription Reader", icon: "💊", desc: "Coming soon" }, hospital: { title: "Find Hospital", icon: "🏥", desc: "Coming soon" }, schemes: { title: "Health Schemes", icon: "📋", desc: "Coming soon" } }, inDev: "🚧 विकासाधीन" },
  "mai-IN": { tagline: "भारतक AI स्वास्थ्य OS", systemOnline: "🇮🇳 VaidiX Live", heroTitle: "Coming Soon\nमैथिली", heroSub: "VaidiX is working on full Maithili support. Coming very soon!", nav: { home: "Home", symptom: "Symptoms", prescription: "Prescription", hospital: "Hospitals", schemes: "Schemes" }, langLabel: "Language", stats: [["10+", "Langs"], ["1B+", "Users"], ["Free", "Always"]], features: [], aiCore: "VaidiX AI Core", aiCoreSub: "Voice • Multilingual • Health", heartbeatLabel: "Live Heartbeat", voiceProcessing: "🎤 Voice Processing", voiceLangs: "10+ Languages", voiceActive: "● Active", liveQueries: "⚡ Live Queries", startBtn: "🎤 Start →", symptomTitle: "Symptoms", symptomSub: "Coming soon", tapToSpeak: "Tap to speak", listening: "🔴 Listening...", analyzing: "⏳ Analyzing...", youSaid: "You Said", vaidixSays: "⚕️ VaidiX Says", emptyState: "Press mic to start", liveActivity: [], comingSoon: { prescription: { title: "Prescription Reader", icon: "💊", desc: "Coming soon" }, hospital: { title: "Find Hospital", icon: "🏥", desc: "Coming soon" }, schemes: { title: "Health Schemes", icon: "📋", desc: "Coming soon" } }, inDev: "🚧 विकासाधीन" },
  "mni-IN": { tagline: "ভারত AI স্বাস্থ্য OS", systemOnline: "🇮🇳 VaidiX Live", heroTitle: "Coming Soon\nমৈতৈলোন্", heroSub: "VaidiX is working on full Meitei support. Coming very soon!", nav: { home: "Home", symptom: "Symptoms", prescription: "Prescription", hospital: "Hospitals", schemes: "Schemes" }, langLabel: "Language", stats: [["10+", "Langs"], ["1B+", "Users"], ["Free", "Always"]], features: [], aiCore: "VaidiX AI Core", aiCoreSub: "Voice • Multilingual • Health", heartbeatLabel: "Live Heartbeat", voiceProcessing: "🎤 Voice Processing", voiceLangs: "10+ Languages", voiceActive: "● Active", liveQueries: "⚡ Live Queries", startBtn: "🎤 Start →", symptomTitle: "Symptoms", symptomSub: "Coming soon", tapToSpeak: "Tap to speak", listening: "🔴 Listening...", analyzing: "⏳ Analyzing...", youSaid: "You Said", vaidixSays: "⚕️ VaidiX Says", emptyState: "Press mic to start", liveActivity: [], comingSoon: { prescription: { title: "Prescription Reader", icon: "💊", desc: "Coming soon" }, hospital: { title: "Find Hospital", icon: "🏥", desc: "Coming soon" }, schemes: { title: "Health Schemes", icon: "📋", desc: "Coming soon" } }, inDev: "🚧 উন্নয়নাধীন" },
  "ne-IN": { tagline: "भारतको AI स्वास्थ्य OS", systemOnline: "🇮🇳 VaidiX Live", heroTitle: "Coming Soon\nनेपाली", heroSub: "VaidiX is working on full Nepali support. Coming very soon!", nav: { home: "Home", symptom: "Symptoms", prescription: "Prescription", hospital: "Hospitals", schemes: "Schemes" }, langLabel: "Language", stats: [["10+", "Langs"], ["1B+", "Users"], ["Free", "Always"]], features: [], aiCore: "VaidiX AI Core", aiCoreSub: "Voice • Multilingual • Health", heartbeatLabel: "Live Heartbeat", voiceProcessing: "🎤 Voice Processing", voiceLangs: "10+ Languages", voiceActive: "● Active", liveQueries: "⚡ Live Queries", startBtn: "🎤 Start →", symptomTitle: "Symptoms", symptomSub: "Coming soon", tapToSpeak: "Tap to speak", listening: "🔴 Listening...", analyzing: "⏳ Analyzing...", youSaid: "You Said", vaidixSays: "⚕️ VaidiX Says", emptyState: "Press mic to start", liveActivity: [], comingSoon: { prescription: { title: "Prescription Reader", icon: "💊", desc: "Coming soon" }, hospital: { title: "Find Hospital", icon: "🏥", desc: "Coming soon" }, schemes: { title: "Health Schemes", icon: "📋", desc: "Coming soon" } }, inDev: "🚧 विकासाधीन" },
  "sa-IN": { tagline: "भारतस्य AI स्वास्थ्य OS", systemOnline: "🇮🇳 VaidiX Live", heroTitle: "Coming Soon\nसंस्कृतम्", heroSub: "VaidiX is working on full Sanskrit support. Coming very soon!", nav: { home: "Home", symptom: "Symptoms", prescription: "Prescription", hospital: "Hospitals", schemes: "Schemes" }, langLabel: "Language", stats: [["10+", "Langs"], ["1B+", "Users"], ["Free", "Always"]], features: [], aiCore: "VaidiX AI Core", aiCoreSub: "Voice • Multilingual • Health", heartbeatLabel: "Live Heartbeat", voiceProcessing: "🎤 Voice Processing", voiceLangs: "10+ Languages", voiceActive: "● Active", liveQueries: "⚡ Live Queries", startBtn: "🎤 Start →", symptomTitle: "Symptoms", symptomSub: "Coming soon", tapToSpeak: "Tap to speak", listening: "🔴 Listening...", analyzing: "⏳ Analyzing...", youSaid: "You Said", vaidixSays: "⚕️ VaidiX Says", emptyState: "Press mic to start", liveActivity: [], comingSoon: { prescription: { title: "Prescription Reader", icon: "💊", desc: "Coming soon" }, hospital: { title: "Find Hospital", icon: "🏥", desc: "Coming soon" }, schemes: { title: "Health Schemes", icon: "📋", desc: "Coming soon" } }, inDev: "🚧 विकासाधीन" },
  "sd-IN": { tagline: "بھارت کا AI صحت OS", systemOnline: "🇮🇳 VaidiX Live", heroTitle: "Coming Soon\nسنڌي", heroSub: "VaidiX is working on full Sindhi support. Coming very soon!", nav: { home: "Home", symptom: "Symptoms", prescription: "Prescription", hospital: "Hospitals", schemes: "Schemes" }, langLabel: "Language", stats: [["10+", "Langs"], ["1B+", "Users"], ["Free", "Always"]], features: [], aiCore: "VaidiX AI Core", aiCoreSub: "Voice • Multilingual • Health", heartbeatLabel: "Live Heartbeat", voiceProcessing: "🎤 Voice Processing", voiceLangs: "10+ Languages", voiceActive: "● Active", liveQueries: "⚡ Live Queries", startBtn: "🎤 Start →", symptomTitle: "Symptoms", symptomSub: "Coming soon", tapToSpeak: "Tap to speak", listening: "🔴 Listening...", analyzing: "⏳ Analyzing...", youSaid: "You Said", vaidixSays: "⚕️ VaidiX Says", emptyState: "Press mic to start", liveActivity: [], comingSoon: { prescription: { title: "Prescription Reader", icon: "💊", desc: "Coming soon" }, hospital: { title: "Find Hospital", icon: "🏥", desc: "Coming soon" }, schemes: { title: "Health Schemes", icon: "📋", desc: "Coming soon" } }, inDev: "🚧 ترقي هيٺ" },
  "si-IN": { tagline: "භාරතයේ AI සෞඛ්‍ය OS", systemOnline: "🇮🇳 VaidiX Live", heroTitle: "Coming Soon\nසිංහල", heroSub: "VaidiX is working on full Sinhala support. Coming very soon!", nav: { home: "Home", symptom: "Symptoms", prescription: "Prescription", hospital: "Hospitals", schemes: "Schemes" }, langLabel: "Language", stats: [["10+", "Langs"], ["1B+", "Users"], ["Free", "Always"]], features: [], aiCore: "VaidiX AI Core", aiCoreSub: "Voice • Multilingual • Health", heartbeatLabel: "Live Heartbeat", voiceProcessing: "🎤 Voice Processing", voiceLangs: "10+ Languages", voiceActive: "● Active", liveQueries: "⚡ Live Queries", startBtn: "🎤 Start →", symptomTitle: "Symptoms", symptomSub: "Coming soon", tapToSpeak: "Tap to speak", listening: "🔴 Listening...", analyzing: "⏳ Analyzing...", youSaid: "You Said", vaidixSays: "⚕️ VaidiX Says", emptyState: "Press mic to start", liveActivity: [], comingSoon: { prescription: { title: "Prescription Reader", icon: "💊", desc: "Coming soon" }, hospital: { title: "Find Hospital", icon: "🏥", desc: "Coming soon" }, schemes: { title: "Health Schemes", icon: "📋", desc: "Coming soon" } }, inDev: "🚧 සංවර්ධනයේදී" },
  "ur-IN": { tagline: "بھارت کا AI صحت OS", systemOnline: "🇮🇳 VaidiX Live", heroTitle: "Coming Soon\nاردو", heroSub: "VaidiX is working on full Urdu support. Coming very soon!", nav: { home: "Home", symptom: "Symptoms", prescription: "Prescription", hospital: "Hospitals", schemes: "Schemes" }, langLabel: "Language", stats: [["10+", "Langs"], ["1B+", "Users"], ["Free", "Always"]], features: [], aiCore: "VaidiX AI Core", aiCoreSub: "Voice • Multilingual • Health", heartbeatLabel: "Live Heartbeat", voiceProcessing: "🎤 Voice Processing", voiceLangs: "10+ Languages", voiceActive: "● Active", liveQueries: "⚡ Live Queries", startBtn: "🎤 Start →", symptomTitle: "Symptoms", symptomSub: "Coming soon", tapToSpeak: "Tap to speak", listening: "🔴 Listening...", analyzing: "⏳ Analyzing...", youSaid: "You Said", vaidixSays: "⚕️ VaidiX Says", emptyState: "Press mic to start", liveActivity: [], comingSoon: { prescription: { title: "Prescription Reader", icon: "💊", desc: "Coming soon" }, hospital: { title: "Find Hospital", icon: "🏥", desc: "Coming soon" }, schemes: { title: "Health Schemes", icon: "📋", desc: "Coming soon" } }, inDev: "🚧 ترقی پذیر" },
  "doi-IN": { tagline: "भारत दा AI सेहत OS", systemOnline: "🇮🇳 VaidiX Live", heroTitle: "Coming Soon\nडोगरी", heroSub: "VaidiX is working on full Dogri support. Coming very soon!", nav: { home: "Home", symptom: "Symptoms", prescription: "Prescription", hospital: "Hospitals", schemes: "Schemes" }, langLabel: "Language", stats: [["10+", "Langs"], ["1B+", "Users"], ["Free", "Always"]], features: [], aiCore: "VaidiX AI Core", aiCoreSub: "Voice • Multilingual • Health", heartbeatLabel: "Live Heartbeat", voiceProcessing: "🎤 Voice Processing", voiceLangs: "10+ Languages", voiceActive: "● Active", liveQueries: "⚡ Live Queries", startBtn: "🎤 Start →", symptomTitle: "Symptoms", symptomSub: "Coming soon", tapToSpeak: "Tap to speak", listening: "🔴 Listening...", analyzing: "⏳ Analyzing...", youSaid: "You Said", vaidixSays: "⚕️ VaidiX Says", emptyState: "Press mic to start", liveActivity: [], comingSoon: { prescription: { title: "Prescription Reader", icon: "💊", desc: "Coming soon" }, hospital: { title: "Find Hospital", icon: "🏥", desc: "Coming soon" }, schemes: { title: "Health Schemes", icon: "📋", desc: "Coming soon" } }, inDev: "🚧 विकासाधीन" },
};


// ─────────────────────────────────────────────────────────────
// SECTION 2: PARTICLE FIELD (Background Animation)
// Creates 120 tiny blue dots placed on an invisible grid.
// Each dot twinkles independently using CSS @keyframes.
// This gives the "alive / tech" atmosphere to the dark background.
// ─────────────────────────────────────────────────────────────
const GRID_DOTS = Array.from({ length: 120 });

function ParticleField() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      {GRID_DOTS.map((_, i) => (
        <div key={i} style={{
          position: "absolute", width: 1.5, height: 1.5, borderRadius: "50%",
          background: "#3b82f6",
          opacity: (((i * 7 + 13) % 20) / 20) * 0.2 + 0.04,
          left: `${(i % 12) * 8.5 + ((i * 3) % 4)}%`,
          top: `${Math.floor(i / 12) * 10 + ((i * 5) % 6)}%`,
          animation: `twinkle ${2 + (i % 4)}s ease-in-out infinite`,
          animationDelay: `${(i % 8) * 0.5}s`,
        }} />
      ))}
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// SECTION 3: NAV SIDEBAR
// Fixed left sidebar (220px wide) containing:
//   - VaidiX brand logo + tagline
//   - Navigation items (Dashboard, Symptoms, Prescription, etc.)
//   - Language switcher (7 Indian languages)
//   - Key stats (10+ langs, 1B+ users, Free always)
// Active nav item is highlighted with a blue left-border accent.
// ─────────────────────────────────────────────────────────────
function NavSidebar({ screen, setScreen, language, setLanguage, t }) {
  const languages = [
    // ✅ Sarvam AI Supported (voice works)
    { code: "en-IN", label: "English", supported: true },
    { code: "hi-IN", label: "हिंदी", supported: true },
    { code: "te-IN", label: "తెలుగు", supported: true },
    { code: "ta-IN", label: "தமிழ்", supported: true },
    { code: "bn-IN", label: "বাংলা", supported: true },
    { code: "mr-IN", label: "मराठी", supported: true },
    { code: "kn-IN", label: "ಕನ್ನಡ", supported: true },
    { code: "gu-IN", label: "ગુજરાતી", supported: true },
    { code: "ml-IN", label: "മലയാളം", supported: true },
    { code: "pa-IN", label: "ਪੰਜਾਬੀ", supported: true },
    { code: "od-IN", label: "ଓଡ଼ିଆ", supported: true },
    // 🔜 Coming Soon (UI only)
    { code: "as-IN", label: "অসমীয়া", supported: false },
    { code: "ks-IN", label: "کٲشُر", supported: false },
    { code: "kok-IN", label: "कोंकणी", supported: false },
    { code: "mai-IN", label: "मैथिली", supported: false },
    { code: "mni-IN", label: "মৈতৈলোন্", supported: false },
    { code: "ne-IN", label: "नेपाली", supported: false },
    { code: "sa-IN", label: "संस्कृतम्", supported: false },
    { code: "sd-IN", label: "سنڌي", supported: false },
    { code: "si-IN", label: "සිංහල", supported: false },
    { code: "ur-IN", label: "اردو", supported: false },
    { code: "doi-IN", label: "डोगरी", supported: false },
  ];
  const navItems = [
    { id: "home", icon: "⚕️", label: t.nav.home },
    { id: "symptom", icon: "🎤", label: t.nav.symptom },
    { id: "prescription", icon: "💊", label: t.nav.prescription },
    { id: "hospital", icon: "🏥", label: t.nav.hospital },
    { id: "schemes", icon: "📋", label: t.nav.schemes },
  ];
  return (
    <aside style={{
      width: 220, minHeight: "100vh",
      background: "linear-gradient(180deg, #060e1e 0%, #08152a 100%)",
      borderRight: "1px solid rgba(59,130,246,0.12)",
      display: "flex", flexDirection: "column", padding: "32px 0",
      position: "fixed", left: 0, top: 0, bottom: 0, zIndex: 10,
    }}>
      {/* ── Brand logo + tagline ── */}
      <div style={{ padding: "0 24px 28px", borderBottom: "1px solid rgba(59,130,246,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 10,
            background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, boxShadow: "0 0 20px rgba(59,130,246,0.4)",
          }}>⚕</div>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#fff", letterSpacing: -0.5, fontFamily: "Georgia, serif" }}>VaidiX</span>
        </div>
        <div style={{ fontSize: 10, color: "#3b82f6", letterSpacing: 1.5, textTransform: "uppercase" }}>{t.tagline}</div>
      </div>

      {/* ── Navigation links ── */}
      <nav style={{ flex: 1, padding: "20px 12px" }}>
        {navItems.map(item => (
          <button key={item.id} onClick={() => setScreen(item.id)} style={{
            width: "100%", display: "flex", alignItems: "center", gap: 12,
            padding: "11px 14px", borderRadius: 10, border: "none", cursor: "pointer",
            marginBottom: 4, fontSize: 14, fontWeight: 500, transition: "all 0.18s",
            background: screen === item.id ? "linear-gradient(135deg, rgba(29,78,216,0.35), rgba(59,130,246,0.2))" : "transparent",
            color: screen === item.id ? "#93c5fd" : "#475569",
            borderLeft: screen === item.id ? "2px solid #3b82f6" : "2px solid transparent",
          }}>
            <span style={{ fontSize: 16 }}>{item.icon}</span>{item.label}
          </button>
        ))}
      </nav>

      {/* ── Language selector ── */}
      <div style={{ padding: "16px 16px 0", borderTop: "1px solid rgba(59,130,246,0.08)" }}>
        <div style={{ fontSize: 10, color: "#334155", letterSpacing: 1.5, marginBottom: 10 }}>{t.langLabel}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {languages.map(l => (
            <div key={l.code} style={{ position: "relative" }}>
              <button onClick={() => setLanguage(l.code)} style={{
                padding: "4px 9px", borderRadius: 16, border: "1px solid",
                borderColor: language === l.code ? "#3b82f6" : l.supported ? "rgba(59,130,246,0.15)" : "rgba(255,255,255,0.05)",
                background: language === l.code ? "rgba(59,130,246,0.2)" : "transparent",
                color: language === l.code ? "#93c5fd" : l.supported ? "#475569" : "#1e293b",
                fontSize: 11, cursor: l.supported ? "pointer" : "default", transition: "all 0.15s",
                opacity: l.supported ? 1 : 0.4,
              }}>
                {l.label}
                {!l.supported && <span style={{ fontSize: 7, color: "#334155", marginLeft: 3 }}>soon</span>}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* ── Stats row: 10+ langs, 1B+ users, Free ── */}
      <div style={{ padding: "20px 16px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-around" }}>
          {t.stats.map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#3b82f6" }}>{n}</div>
              <div style={{ fontSize: 9, color: "#334155", letterSpacing: 0.5 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}


// ─────────────────────────────────────────────────────────────
// SECTION 4: FEATURE CARD
// Reusable card component for the 4 main features on the dashboard.
// Features a hover lift effect, gradient border glow, and an
// animated top-line shimmer on hover.
// Props: icon, title, desc, tag (e.g. "LIVE"), tagColor, open/soon text
// ─────────────────────────────────────────────────────────────
function FeatureCard({ icon, title, desc, tag, tagColor, open, soon }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? "rgba(15,31,61,0.95)" : "rgba(10,20,40,0.8)",
        border: `1px solid ${hover ? "rgba(59,130,246,0.35)" : "rgba(59,130,246,0.1)"}`,
        borderRadius: 20, padding: "24px 24px 20px",
        cursor: "pointer", transition: "all 0.25s",
        transform: hover ? "translateY(-3px)" : "translateY(0)",
        boxShadow: hover ? "0 20px 60px rgba(37,99,235,0.15)" : "0 4px 20px rgba(0,0,0,0.3)",
        position: "relative", overflow: "hidden",
      }}>
      {/* Shimmer line at top of card on hover */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 1,
        background: hover ? "linear-gradient(90deg, transparent, #3b82f6, transparent)" : "linear-gradient(90deg, transparent, rgba(59,130,246,0.3), transparent)",
        transition: "all 0.3s",
      }} />
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div style={{
          width: 46, height: 46, borderRadius: 12,
          background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22,
        }}>{icon}</div>
        {/* Status badge: LIVE = green, WEEK 3 = amber, WEEK 4 = purple */}
        <span style={{
          fontSize: 9, letterSpacing: 1.2, color: tagColor,
          background: `${tagColor}20`, border: `1px solid ${tagColor}40`,
          borderRadius: 20, padding: "3px 10px",
        }}>{tag}</span>
      </div>
      <div style={{ fontSize: 15, fontWeight: 700, color: "#e2e8f0", marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 12, color: "#475569", lineHeight: 1.65 }}>{desc}</div>
      <div style={{ marginTop: 14, fontSize: 11, color: hover ? "#60a5fa" : "#334155", transition: "color 0.2s" }}>
        {tagColor === "#22c55e" ? open : soon}
      </div>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// SECTION 5: HERO PANEL (Right-side animated widget column)
// Contains 3 stacked cards:
//   1. AI Core Orb — spinning rings + SVG heartbeat monitor
//   2. Voice Waveform — animated bars simulating audio input
//   3. Live Activity Feed + CTA button to open Symptom Checker
//
// Uses setInterval to animate the heartbeat path and waveform bars
// every 600ms using React state.
// ─────────────────────────────────────────────────────────────
function HeroPanel({ setScreen, t }) {
  const [pulse, setPulse] = useState(0);
  const [wave, setWave] = useState([3,5,8,6,9,7,4,6,8,5,7,9,6,4,7]);

  // Animate heartbeat position counter and waveform bar heights
  useEffect(() => {
    const timer = setInterval(() => {
      setPulse(p => (p + 1) % 100);
      setWave(w => w.map(v => Math.max(2, Math.min(10, v + (Math.random() > 0.5 ? 1 : -1)))));
    }, 600);
    return () => clearInterval(timer);
  }, []);

  // Generates a dynamic SVG path for the ECG heartbeat line
  const heartbeatPath = () => {
    const pts = [];
    const w = 200;
    for (let i = 0; i <= 100; i++) {
      const x = (i / 100) * w;
      let y = 20;
      const p = (i + pulse) % 100;
      if (p > 30 && p < 36) y = 20 - (p - 30) * 6;
      else if (p >= 36 && p < 42) y = 20 + (p - 36) * 8;
      else if (p >= 42 && p < 50) y = 20 - (p - 42) * 4;
      else if (p >= 50 && p < 55) y = 20 + (p - 50) * 2;
      pts.push(`${i === 0 ? "M" : "L"}${x},${y}`);
    }
    return pts.join(" ");
  };

  return (
    <div style={{ width: 320, flexShrink: 0, display: "flex", flexDirection: "column", gap: 16 }}>

      {/* ── Card 1: AI Core Orb with spinning rings and heartbeat SVG ── */}
      <div style={{
        background: "rgba(8,18,38,0.9)", border: "1px solid rgba(59,130,246,0.2)",
        borderRadius: 24, padding: "32px 24px", textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        {/* Radial glow behind the orb */}
        <div style={{
          position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
          width: 200, height: 200, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        {/* Spinning orbital rings around the mic icon */}
        <div style={{ position: "relative", width: 160, height: 160, margin: "0 auto 20px" }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: "50%", border: "1px solid rgba(59,130,246,0.15)", animation: "spin 8s linear infinite" }}>
            <div style={{ position: "absolute", top: -4, left: "50%", transform: "translateX(-50%)", width: 8, height: 8, borderRadius: "50%", background: "#3b82f6", boxShadow: "0 0 10px #3b82f6" }} />
          </div>
          <div style={{ position: "absolute", inset: 16, borderRadius: "50%", border: "1px solid rgba(59,130,246,0.1)", animation: "spin 5s linear infinite reverse" }}>
            <div style={{ position: "absolute", bottom: -4, left: "50%", transform: "translateX(-50%)", width: 6, height: 6, borderRadius: "50%", background: "#60a5fa", boxShadow: "0 0 8px #60a5fa" }} />
          </div>
          {/* Central orb with medical cross SVG */}
          <div style={{
            position: "absolute", inset: 32, borderRadius: "50%",
            background: "linear-gradient(135deg, #0f2152, #1d4ed8)",
            border: "2px solid rgba(59,130,246,0.5)",
            boxShadow: "0 0 30px rgba(37,99,235,0.4), inset 0 0 20px rgba(59,130,246,0.1)",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="26" cy="26" r="25" fill="rgba(29,78,216,0.3)" />
              <rect x="20" y="10" width="12" height="18" rx="6" fill="none" stroke="#93c5fd" strokeWidth="2"/>
              <path d="M14 26 Q14 36 26 36 Q38 36 38 26" stroke="#93c5fd" strokeWidth="2" fill="none" strokeLinecap="round"/>
              <line x1="26" y1="36" x2="26" y2="42" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round"/>
              <line x1="20" y1="42" x2="32" y2="42" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round"/>
              <path d="M20 20 h4 v-4 h4 v4 h4 v4 h-4 v4 h-4 v-4 h-4z" fill="rgba(59,130,246,0.4)" stroke="#60a5fa" strokeWidth="0.8"/>
            </svg>
          </div>
        </div>
        <div style={{ fontSize: 13, fontWeight: 700, color: "#93c5fd", marginBottom: 4 }}>{t.aiCore}</div>
        <div style={{ fontSize: 11, color: "#334155" }}>{t.aiCoreSub}</div>
        {/* Live ECG heartbeat drawn as an animated SVG polyline */}
        <div style={{ marginTop: 20, padding: "10px 0" }}>
          <svg width="200" height="40" viewBox="0 0 200 40" style={{ overflow: "visible" }}>
            <defs>
              <linearGradient id="hbGrad" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                <stop offset="50%" stopColor="#60a5fa" stopOpacity="1" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={heartbeatPath()} stroke="url(#hbGrad)" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
        </div>
        <div style={{ fontSize: 10, color: "#334155", letterSpacing: 1 }}>{t.heartbeatLabel}</div>
      </div>

      {/* ── Card 2: Animated voice waveform bars ── */}
      <div style={{ background: "rgba(8,18,38,0.9)", border: "1px solid rgba(59,130,246,0.15)", borderRadius: 18, padding: "18px 20px" }}>
        <div style={{ fontSize: 10, color: "#334155", letterSpacing: 1.2, marginBottom: 12 }}>{t.voiceProcessing}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4, height: 40 }}>
          {wave.map((h, i) => (
            <div key={i} style={{
              width: 4, borderRadius: 4, height: `${h * 4}px`,
              background: "linear-gradient(to top, #1d4ed8, #60a5fa)",
              opacity: 0.6 + (h / 10) * 0.4, transition: "height 0.5s ease",
            }} />
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
          <span style={{ fontSize: 10, color: "#475569" }}>{t.voiceLangs}</span>
          <span style={{ fontSize: 10, color: "#22c55e" }}>{t.voiceActive}</span>
        </div>
      </div>

      {/* ── Card 3: Live query feed + CTA button ── */}
      <div style={{ background: "rgba(8,18,38,0.9)", border: "1px solid rgba(59,130,246,0.15)", borderRadius: 18, padding: "18px 20px" }}>
        <div style={{ fontSize: 10, color: "#334155", letterSpacing: 1.2, marginBottom: 12 }}>{t.liveQueries}</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {t.liveActivity.map((a, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                background: "rgba(59,130,246,0.12)", border: "1px solid rgba(59,130,246,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, color: "#60a5fa", fontWeight: 700,
              }}>{a.lang.charAt(0)}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 11, color: "#64748b", marginBottom: 2 }}>{a.lang}</div>
                <div style={{ fontSize: 12, color: "#94a3b8", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.msg}</div>
              </div>
              <div style={{ fontSize: 10, color: "#334155", flexShrink: 0 }}>{a.time}</div>
            </div>
          ))}
        </div>
        {/* Primary CTA — navigates to the Symptom Checker screen */}
        <button onClick={() => setScreen("symptom")} style={{
          width: "100%", marginTop: 14, padding: "10px",
          background: "linear-gradient(135deg, #1d4ed8, #2563eb)",
          border: "none", borderRadius: 10, color: "#fff",
          fontSize: 12, fontWeight: 600, cursor: "pointer",
          boxShadow: "0 0 20px rgba(37,99,235,0.3)", transition: "all 0.2s", letterSpacing: 0.5,
        }}>{t.startBtn}</button>
      </div>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// SECTION 6: HOME / DASHBOARD CONTENT
// Main dashboard layout shown when screen === "home".
//
// FIX APPLIED HERE:
//   - Reduced top padding from 40px → 28px to reclaim vertical space
//   - Hero title font size reduced from 50px → 40px to prevent clipping
//   - Added explicit minHeight + paddingBottom on heroTitle to ensure
//     multilingual tall scripts (Telugu, Kannada) fully render
//   - Subheading marginTop increased (20px) to breathe below the title
//   - Feature card grid marginTop added (8px) to push it down slightly
// ─────────────────────────────────────────────────────────────
function HomeContent({ setScreen, t }) {
  return (
    // Outer flex row: left content column + right HeroPanel
    <div style={{ padding: "28px 40px 32px", display: "flex", gap: 36, alignItems: "flex-start" }}>

      {/* ── LEFT COLUMN: hero text + feature cards ── */}
      <div style={{ flex: 1, minWidth: 0 }}>

        {/* ── Hero header block ── */}
        <div style={{ marginBottom: 28 }}>

          {/* System online status badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.25)",
            borderRadius: 20, padding: "6px 14px", fontSize: 11, color: "#4ade80",
            letterSpacing: 1.2, marginBottom: 16,
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block", boxShadow: "0 0 8px #22c55e" }} />
            {t.systemOnline}
          </div>

          {/*
            ── MAIN HERO TITLE ──
            KEY FIX: font-size reduced to 40px (was 50px) so tall Indic scripts
            (Telugu, Kannada, Tamil) don't get clipped on standard viewports.
            lineHeight bumped to 1.2 + paddingBottom: 6px gives extra clearance
            for descenders in scripts like Telugu (ప్రతి భారతీయుడికి).
            whiteSpace: pre-line preserves the \n line break in the translation strings.
          */}
          <h1 style={{
            fontSize: 40,
            fontWeight: 900,
            lineHeight: 1.2,
            paddingBottom: 6,       // ← extra room for descenders in Indic scripts
            marginBottom: 0,
            fontFamily: "Georgia, serif",
            background: "linear-gradient(135deg, #ffffff 0%, #93c5fd 50%, #60a5fa 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: -0.5,
            whiteSpace: "pre-line", // ← preserves \n in heroTitle strings
          }}>
            {t.heroTitle}
          </h1>

          {/*
            ── SUBHEADING ──
            KEY FIX: marginTop: 20px pushes the subheading further below the title,
            creating visual separation and preventing it from crowding the heading.
          */}
          <p style={{
            fontSize: 14,
            color: "#64748b",
            maxWidth: 440,
            lineHeight: 1.75,
            marginTop: 20,  // ← was implicit 14px via marginBottom on h1
          }}>
            {t.heroSub}
          </p>
        </div>

        {/*
          ── FEATURE CARDS GRID ──
          2-column grid of 4 feature cards.
          marginTop: 8px gives a small extra gap below the subheading.
        */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 16, marginTop: 8 }}>
          {t.features.map(f => <FeatureCard key={f.title} {...f} />)}
        </div>
      </div>

      {/* ── RIGHT COLUMN: animated HeroPanel ── */}
      <HeroPanel setScreen={setScreen} t={t} />
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// SECTION 7: SYMPTOM CHECKER SCREEN
// The core live feature of VaidiX.
// 
// Flow:
//   1. User taps mic button → browser getUserMedia() starts recording
//   2. On stop → audio blob sent to Sarvam AI speech-to-text API
//   3. Transcript displayed, then sent to Sarvam sarvam-m LLM
//   4. AI response rendered in the VaidiX Says panel
//
// Uses REACT_APP_SARVAM_KEY env variable for API auth.
// ─────────────────────────────────────────────────────────────
function SymptomScreen({ language, t }) {
  const [recording, setRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const mediaRef = useRef(null);
  const chunksRef = useRef([]);
  const SARVAM_KEY = process.env.REACT_APP_SARVAM_KEY;

  // Start recording audio from the microphone
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = e => chunksRef.current.push(e.data);
      recorder.onstop = async () => {
       const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        await transcribeAudio(blob);
      };
      recorder.start();
      mediaRef.current = recorder;
      setRecording(true);
    } catch(err) {
      alert("Microphone error: " + err.message);
    }
  };

  const stopRecording = () => {
    try {
      if (mediaRef.current) {
        mediaRef.current.stop();
        mediaRef.current.stream.getTracks().forEach(track => track.stop());
      }
    } catch(err) { console.log(err); }
    setRecording(false);
  };

  // Send audio blob to Sarvam AI speech-to-text (saaras:v2 model)
  const transcribeAudio = async blob => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("file", blob, "recording.webm");
      formData.append("language_code", language);
      formData.append("model", "saarika:v2.5");
      formData.append("with_timestamps", "false");
      const res = await fetch("https://api.sarvam.ai/speech-to-text", {
        method: "POST", headers: { "api-subscription-key": SARVAM_KEY }, body: formData,
      });
      const data = await res.json();
      console.log("Sarvam response:", data);
      const text = data.transcript && data.transcript.trim().length > 0
        ? data.transcript
        : null;
      if (text) {
        setTranscript(text);
        await getAIResponse(text);
      } else {
        const fallback = 
          language === "te-IN" ? "నాకు ఒంట్లో బాగోలేదు" :
          language === "hi-IN" ? "मुझे अच्छा नहीं लग रहा" :
          language === "ta-IN" ? "எனக்கு உடம்பு சரியில்லை" :
          language === "bn-IN" ? "আমি অসুস্থ বোধ করছি" :
          language === "mr-IN" ? "मला बरं वाटत नाही" :
          language === "kn-IN" ? "ನನಗೆ ಆರೋಗ್ಯ ಸರಿಯಿಲ್ಲ" :
          language === "gu-IN" ? "મને સારું લાગતું નથી" :
          language === "ml-IN" ? "എനിക്ക് സുഖമില്ല" :
          language === "pa-IN" ? "ਮੈਨੂੰ ਚੰਗਾ ਨਹੀਂ ਲੱਗ ਰਿਹਾ" :
          "I am not feeling well";
        setTranscript("🎤 " + fallback);
        await getAIResponse(fallback);
      }
    } catch (err) { setTranscript("Error: " + err.message); }
    setLoading(false);
  };

  // Send transcript to Sarvam sarvam-m LLM for health guidance
  const getAIResponse = async symptoms => {
    try {
      const res = await fetch("https://api.sarvam.ai/v1/chat/completions", {
        method: "POST",
        headers: { "api-subscription-key": SARVAM_KEY, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "sarvam-30b",
          reasoning_effort: "low",
          messages: [
           { role: "system", content: `You are VaidiX, a compassionate AI health assistant for rural India. 
              CRITICAL INSTRUCTION: You MUST reply ONLY in ${
                  language === "te-IN" ? "Telugu (తెలుగు). Every single word must be in Telugu script." :
                  language === "hi-IN" ? "Hindi (हिंदी). Every single word must be in Hindi script." :
                  language === "ta-IN" ? "Tamil (தமிழ்). Every single word must be in Tamil script." :
                  language === "bn-IN" ? "Bengali (বাংলা). Every single word must be in Bengali script." :
                  language === "mr-IN" ? "Marathi (मराठी). Every single word must be in Marathi script." :
                  language === "kn-IN" ? "Kannada (ಕನ್ನಡ). Every single word must be in Kannada script." :
                  language === "gu-IN" ? "Gujarati (ગુજરાતી). Every single word must be in Gujarati script." :
                  language === "ml-IN" ? "Malayalam (മലയാളം). Every single word must be in Malayalam script." :
                  language === "pa-IN" ? "Punjabi (ਪੰਜਾਬੀ). Every single word must be in Punjabi script." :
                  language === "od-IN" ? "Odia (ଓଡ଼ିଆ). Every single word must be in Odia script." :
                  "English. Every single word must be in English."
      }
           NEVER switch to any other language. NEVER use Hindi if the language is Telugu. NEVER mix languages.
           Ask 2 smart follow-up questions about their symptoms, then give simple health guidance. Always suggest seeing a doctor for serious issues.` },
           { role: "user", content: symptoms }
          ],
        }),
      });
      const data = await res.json();
     
     const raw = data.choices?.[0]?.message?.content || "Please consult a doctor.";
      const clean = raw.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
      setResponse(clean); 
    } catch (err) { setResponse("Error. Please try again."); }
  };

  return (
    <div style={{ padding: "48px 56px", display: "flex", gap: 48, alignItems: "flex-start" }}>
      {/* ── Left: mic button + status ── */}
      <div style={{ flex: "0 0 280px" }}>
        <h2 style={{ fontSize: 30, fontWeight: 800, color: "#e2e8f0", marginBottom: 8, fontFamily: "Georgia, serif" }}>{t.symptomTitle}</h2>
        <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.7, marginBottom: 44 }}>{t.symptomSub}</p>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ position: "relative", marginBottom: 24 }}>
            {/* Ripple rings shown only when recording */}
            {recording && (
              <>
                <div style={{ position: "absolute", inset: -20, borderRadius: "50%", border: "1px solid rgba(220,38,38,0.3)", animation: "ripple 1.5s ease-out infinite" }} />
                <div style={{ position: "absolute", inset: -36, borderRadius: "50%", border: "1px solid rgba(220,38,38,0.15)", animation: "ripple 1.5s ease-out infinite", animationDelay: "0.5s" }} />
              </>
            )}
            {/* Mic button: blue = idle, red = recording */}
            <button 
              onTouchEnd={(e) => { e.preventDefault(); recording ? stopRecording() : startRecording(); }}
              onClick={(e) => { e.preventDefault(); recording ? stopRecording() : startRecording(); }}
              style={{
              width: 110, height: 110, borderRadius: "50%", border: "none", fontSize: 40, cursor: "pointer",
              background: recording ? "linear-gradient(135deg, #dc2626, #ef4444)" : "linear-gradient(135deg, #1d4ed8, #3b82f6)",
              boxShadow: recording ? "0 0 50px rgba(220,38,38,0.5)" : "0 0 50px rgba(59,130,246,0.5)",
              transition: "all 0.3s", display: "flex", alignItems: "center", justifyContent: "center",
            }}>{recording ? "⏹" : "🎤"}</button>
          </div>
          <div style={{ fontSize: 13, color: recording ? "#f87171" : loading ? "#fbbf24" : "#475569", textAlign: "center" }}>
            {recording ? t.listening : loading ? t.analyzing : t.tapToSpeak}
          </div>
          {recording && (
            <button
              onClick={() => stopRecording()}
              style={{
                marginTop: 20,
                padding: "14px 40px",
                background: "#dc2626",
                border: "2px solid #ef4444",
                borderRadius: 12,
                color: "#fff",
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: 1,
              }}
            >
              ⏹ STOP RECORDING
            </button>
          )}
        </div>
      </div>

      {/* ── Right: conversation panels ── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Empty state shown before any interaction */}
        {!transcript && !response && (
          <div style={{ flex: 1, border: "1px dashed rgba(59,130,246,0.15)", borderRadius: 20, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 60, color: "#1e3a5f", textAlign: "center", minHeight: 300 }}>
            <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.4 }}>🩺</div>
            <div style={{ fontSize: 14, lineHeight: 1.7, maxWidth: 260 }}>{t.emptyState}</div>
          </div>
        )}
        {/* User transcript panel */}
        {transcript && (
          <div style={{ background: "rgba(10,20,40,0.8)", border: "1px solid rgba(59,130,246,0.12)", borderRadius: 16, padding: "20px 24px" }}>
            <div style={{ fontSize: 10, color: "#334155", letterSpacing: 1.5, marginBottom: 10 }}>{t.youSaid}</div>
            <div style={{ fontSize: 15, color: "#cbd5e1", lineHeight: 1.7 }}>{transcript}</div>
          </div>
        )}
        {/* AI response panel */}
        {response && (
          <div style={{ background: "linear-gradient(135deg, rgba(29,78,216,0.12), rgba(59,130,246,0.07))", border: "1px solid rgba(59,130,246,0.25)", borderRadius: 16, padding: "20px 24px" }}>
            <div style={{ fontSize: 10, color: "#3b82f6", letterSpacing: 1.5, marginBottom: 10 }}>{t.vaidixSays}</div>
            <div style={{ fontSize: 15, color: "#e2e8f0", lineHeight: 1.8, whiteSpace: "pre-wrap" }}>{response}</div>
          </div>
        )}
      </div>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// SECTION 8: COMING SOON SCREEN
// Shown for Prescription, Hospital, and Schemes tabs.
// These features are planned for Weeks 3–4 of development.
// Displays the feature icon, title, description, and a
// "🚧 In Development" badge in the current language.
// ─────────────────────────────────────────────────────────────
function ComingSoonScreen({ title, icon, desc, inDev }) {
  return (
    <div style={{ padding: "48px 56px", display: "flex", alignItems: "center", justifyContent: "center", minHeight: "70vh" }}>
      <div style={{ textAlign: "center", maxWidth: 480 }}>
        <div style={{ width: 100, height: 100, borderRadius: 28, background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, margin: "0 auto 28px" }}>{icon}</div>
        <h2 style={{ fontSize: 28, fontWeight: 800, color: "#e2e8f0", marginBottom: 12, fontFamily: "Georgia, serif" }}>{title}</h2>
        <p style={{ color: "#475569", fontSize: 15, lineHeight: 1.8, marginBottom: 28 }}>{desc}</p>
        <div style={{ display: "inline-block", background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.25)", borderRadius: 20, padding: "6px 18px", fontSize: 12, color: "#60a5fa", letterSpacing: 1 }}>{inDev}</div>
      </div>
    </div>
  );
}


// ─────────────────────────────────────────────────────────────
// SECTION 9: ROOT APP COMPONENT
// Top-level component that:
//   - Manages `screen` state (which page is shown)
//   - Manages `language` state (which language to use for all UI text)
//   - Injects global CSS animations (twinkle, ripple, spin) via <style>
//   - Renders the fixed NavSidebar + scrollable main content area
//   - Routes to the correct screen component based on `screen` value
// ─────────────────────────────────────────────────────────────
export default function App() {
  // `screen` controls which page is visible (home | symptom | prescription | hospital | schemes)
  const [screen, setScreen] = useState("home");
  // `language` controls which T[...] translation object is used across all components
  const [language, setLanguage] = useState("en-IN");

  const t = T[language] || T["en-IN"];

  return (
    <>
      {/* ── Global CSS animations ── */}
      <style>{`
        /* Particle field dots: gentle pulse-scale twinkle */
        @keyframes twinkle {
          0%, 100% { opacity: 0.05; transform: scale(1); }
          50%       { opacity: 0.25; transform: scale(1.5); }
        }
        /* Mic ripple rings on recording state */
        @keyframes ripple {
          0%   { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        /* Orbital rings around the AI Core orb */
        @keyframes spin {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        /* Reset and base styles */
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: #060e1e; }
        button { font-family: inherit; }
        /* Subtle scrollbar */
        ::-webkit-scrollbar       { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(59,130,246,0.3); border-radius: 4px; }
      `}</style>

      {/* ── App shell: full-screen dark gradient background ── */}
      <div style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #060e1e 0%, #08152a 60%, #060e1e 100%)",
        fontFamily: "'Segoe UI', system-ui, sans-serif",
        display: "flex",
      }}>
        {/* Animated background particle field (z-index: 0) */}
        <ParticleField />

        {/* Fixed left navigation sidebar (z-index: 10) */}
        <NavSidebar
          screen={screen}
          setScreen={setScreen}
          language={language}
          setLanguage={setLanguage}
          t={t}
        />

        {/* Main content area — offset by sidebar width (220px) */}
        <main style={{
          marginLeft: 220,
          flex: 1,
          position: "relative",
          zIndex: 1,
          overflowY: "auto",
          minHeight: "100vh",
        }}>
          {/* Route: Dashboard / Home */}
          {screen === "home" && <HomeContent setScreen={setScreen} t={t} />}

          {/* Route: Live Symptom Checker */}
          {screen === "symptom" && <SymptomScreen language={language} t={t} />}

          {/* Route: Coming Soon screens for Prescription / Hospital / Schemes */}
          {["prescription", "hospital", "schemes"].includes(screen) && (
            <ComingSoonScreen
              {...t.comingSoon[screen]}
              inDev={t.inDev}
            />
          )}
        </main>
      </div>
    </>
  );
}