// ===== यहाँ अपनी सेटिंग भरें =====
export const CONFIG = {
  appId: 'raja-ai-6b12d',
  firebase: {
    apiKey: "AIzaSyC_1luFFnbSj7RLlcEPXb90AYykn7qu6pQ",
    authDomain: "raja-ai-6b12d.firebaseapp.com",
    projectId: "raja-ai-6b12d",
    storageBucket: "raja-ai-6b12d.firebasestorage.app",
    messagingSenderId: "912426497469",
    appId: "1:912426497469:web:4ae647e6dfbf087c030ed4"
  },
  welcomeBonus: 100,          // नए यूज़र को शुरुआती वॉलेट बैलेंस (₹)
  demoRecharge: true,         // true = टेस्ट रिचार्ज (बिना पेमेंट). असली पेमेंट के लिए Razorpay जोड़ें, फिर false करें
  panditPins: { 'ast-1': '1111', 'ast-2': '2222', 'ast-3': '3333' },  // पंडित लॉगिन PIN — बदल दें
  adminPin: '9999',           // एडमिन PIN — बदल दें
  jitsiDomain: 'meet.jit.si', // वीडियो/ऑडियो कॉल सर्वर (नीचे README देखें)
  geminiKey: '__GEMINI_KEY__',  // बिल्ड के समय GitHub Secret GEMINI_KEY से भरा जाता है              // AI ज्योतिष के लिए Google Gemini API key
  geminiModel: 'gemini-3.5-flash-lite' // मॉडल का नाम (Google AI Studio में जाँच लें)
};
