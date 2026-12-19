# Astroraudash — GitHub से APK बनाना

## पहली बार (एक बार का सेटअप)
1. github.com पर नई **Private** रिपॉजिटरी बनाएँ (API key सुरक्षित रखने के लिए Private ही रखें).
2. इस zip को कंप्यूटर पर खोलें और **अंदर की सारी फाइलें और फोल्डर** (`.github`, `signing`, `www` समेत) रिपॉजिटरी में अपलोड करें:
   Add file → Upload files → सब कुछ खींचकर डालें → Commit changes.
   (`.github` हिडन फोल्डर न दिखे तो Mac पर Cmd+Shift+. और Windows में "Hidden items" चालू करें.)
3. रिपॉजिटरी में **Settings → Actions → General → Workflow permissions → Read and write permissions** चुनकर Save करें.
4. **Actions** टैब खोलें. "Build APK" अपने-आप चलेगा (न चले तो Run workflow दबाएँ). 6–10 मिनट लगते हैं.
5. APK यहाँ मिलेगा: **Releases** (दाईं तरफ) → सबसे नया build → `Astroraudash-build-N.apk`. फ़ोन में उसे डाउनलोड करके इंस्टॉल करें
