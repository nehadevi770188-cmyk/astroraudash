# Astroraudash — GitHub से APK बनाना

## पहली बार (एक बार का सेटअप)
1. github.com पर नई **Private** रिपॉजिटरी बनाएँ (API key सुरक्षित रखने के लिए Private ही रखें).
2. इस zip को कंप्यूटर पर खोलें और **अंदर की सारी फाइलें और फोल्डर** (`.github`, `signing`, `www` समेत) रिपॉजिटरी में अपलोड करें:
   Add file → Upload files → सब कुछ खींचकर डालें → Commit changes.
   (`.github` हिडन फोल्डर न दिखे तो Mac पर Cmd+Shift+. और Windows में "Hidden items" चालू करें.)
3. रिपॉजिटरी में **Settings → Actions → General → Workflow permissions → Read and write permissions** चुनकर Save करें.
4. **Actions** टैब खोलें. "Build APK" अपने-आप चलेगा (न चले तो Run workflow दबाएँ). 6–10 मिनट लगते हैं.
5. APK यहाँ मिलेगा: **Releases** (दाईं तरफ) → सबसे नया build → `Astroraudash-build-N.apk`. फ़ोन में उसे डाउनलोड करके इंस्टॉल करें ("अनजान स्रोत से इंस्टॉल" की इजाज़त देनी होगी).

## हर नए अपडेट के लिए
1. नई zip का नाम बदलकर ठीक **`update.zip`** रखें.
2. रिपॉजिटरी के मुख्य पेज पर: Add file → Upload files → `update.zip` डालें → Commit.
3. बाकी अपने-आप होगा: zip खुलेगी, फाइलें बदलेंगी, `update.zip` हट जाएगी और नया APK Releases में आ जाएगा.
4. नया APK पुराने ऐप के ऊपर सीधे इंस्टॉल हो जाता है, पुराना ऐप हटाना नहीं पड़ता.

## ध्यान रखें
- `update.zip` से `.github` और `signing` फोल्डर नहीं बदलते (सुरक्षा के लिए).
- `signing/debug.keystore` वही रखें. उसे बदलने पर पुराना ऐप हटाकर नया इंस्टॉल करना पड़ेगा.
- Play Store पर डालने के लिए अलग release keystore चाहिए होगा.
- बिल्ड फेल हो तो Actions में लाल रन खोलकर लॉग मुझे भेजें.

## Firebase और config
- Authentication → Sign-in method → **Anonymous** चालू करें, और Firestore Database बनाएँ.
- Firestore टेस्ट Rules:
```
rules_version = '2';
service cloud.firestore { match /databases/{d}/documents { match /{document=**} { allow read, write: if request.auth != null; } } }
```
- `www/config.js` में PIN बदलें (पंडित और एडमिन), और `demoRecharge` असली पेमेंट जुड़ने तक `true` रहेगा.
- वीडियो कॉल के लिए Jitsi (`meet.jit.si`) एम्बेड में 5 मिनट की सीमा है, असली कॉल के लिए Agora/ZegoCloud/JaaS चाहिए.

## Gemini key (Secret)
key कोड में नहीं रखी जाती। Settings → Secrets and variables → Actions → New repository secret → Name: `GEMINI_KEY`, Value: आपकी key. हर बिल्ड में वह ऐप में अपने-आप भर जाती है.
