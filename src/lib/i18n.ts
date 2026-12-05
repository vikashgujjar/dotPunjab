/**
 * Interface language (December 2026, client request): the reader picks
 * English, Punjabi or Hindi and the interface switches in place, with no
 * redirect. Stories are not machine-translated: a card shows an editor-linked
 * translation when one exists, otherwise the story's original language.
 *
 * Keys are the English source text. A key missing here simply stays in
 * English in every language. The Punjabi and Hindi strings are drafts and
 * need review by a native-speaking editor before launch.
 */
export type Locale = "en" | "pa" | "hi";
export const LOCALES: Locale[] = ["en", "pa", "hi"];
export const LOCALE_STORAGE_KEY = "dp-lang";

export const isLocale = (v: unknown): v is Locale => v === "en" || v === "pa" || v === "hi";

type Entry = { pa: string; hi: string };

export const dict: Record<string, Entry> = {
  // Navigation and sections
  Home: { pa: "ਮੁੱਖ ਪੰਨਾ", hi: "होम" },
  Punjab: { pa: "ਪੰਜਾਬ", hi: "पंजाब" },
  India: { pa: "ਭਾਰਤ", hi: "भारत" },
  World: { pa: "ਦੁਨੀਆ", hi: "दुनिया" },
  Entertainment: { pa: "ਮਨੋਰੰਜਨ", hi: "मनोरंजन" },
  Watch: { pa: "ਵੀਡੀਓ", hi: "वीडियो" },
  Reels: { pa: "ਰੀਲਾਂ", hi: "रील्स" },
  Opinion: { pa: "ਵਿਚਾਰ", hi: "विचार" },
  Breaking: { pa: "ਤਾਜ਼ਾ ਖ਼ਬਰ", hi: "ब्रेकिंग" },
  "Breaking News": { pa: "ਤਾਜ਼ਾ ਖ਼ਬਰਾਂ", hi: "ब्रेकिंग न्यूज़" },
  "Weekly Top 5": { pa: "ਹਫ਼ਤਾਵਾਰੀ ਟੌਪ 5", hi: "साप्ताहिक टॉप 5" },
  "Shorts & Reels": { pa: "ਸ਼ਾਰਟਸ ਤੇ ਰੀਲਾਂ", hi: "शॉर्ट्स और रील्स" },

  // Topics (sub-sections and video categories)
  Agriculture: { pa: "ਖੇਤੀਬਾੜੀ", hi: "कृषि" },
  Culture: { pa: "ਸੱਭਿਆਚਾਰ", hi: "संस्कृति" },
  Heritage: { pa: "ਵਿਰਾਸਤ", hi: "विरासत" },
  Cities: { pa: "ਸ਼ਹਿਰ", hi: "शहर" },
  Food: { pa: "ਖਾਣ-ਪੀਣ", hi: "खान-पान" },
  National: { pa: "ਰਾਸ਼ਟਰੀ", hi: "राष्ट्रीय" },
  "Arts & Crafts": { pa: "ਕਲਾ ਤੇ ਦਸਤਕਾਰੀ", hi: "कला और शिल्प" },
  Travel: { pa: "ਸੈਰ-ਸਪਾਟਾ", hi: "यात्रा" },
  Global: { pa: "ਵਿਸ਼ਵ", hi: "वैश्विक" },
  Environment: { pa: "ਵਾਤਾਵਰਣ", hi: "पर्यावरण" },
  Cinema: { pa: "ਸਿਨੇਮਾ", hi: "सिनेमा" },
  Music: { pa: "ਸੰਗੀਤ", hi: "संगीत" },
  Industry: { pa: "ਇੰਡਸਟਰੀ", hi: "इंडस्ट्री" },
  "Culture & People": { pa: "ਸੱਭਿਆਚਾਰ ਤੇ ਲੋਕ", hi: "संस्कृति और लोग" },
  Editorial: { pa: "ਸੰਪਾਦਕੀ", hi: "संपादकीय" },
  Columns: { pa: "ਕਾਲਮ", hi: "कॉलम" },

  // Header and common actions
  "News. Culture.": { pa: "ਖ਼ਬਰਾਂ। ਸੱਭਿਆਚਾਰ।", hi: "ख़बरें। संस्कृति।" },
  "Entertainment.": { pa: "ਮਨੋਰੰਜਨ।", hi: "मनोरंजन।" },
  "Search stories, videos…": { pa: "ਖ਼ਬਰਾਂ, ਵੀਡੀਓ ਖੋਜੋ…", hi: "ख़बरें, वीडियो खोजें…" },
  Search: { pa: "ਖੋਜੋ", hi: "खोजें" },
  "Search stories and videos": { pa: "ਖ਼ਬਰਾਂ ਤੇ ਵੀਡੀਓ ਖੋਜੋ", hi: "ख़बरें और वीडियो खोजें" },
  "Open menu": { pa: "ਮੀਨੂ ਖੋਲ੍ਹੋ", hi: "मेनू खोलें" },
  "Close menu": { pa: "ਮੀਨੂ ਬੰਦ ਕਰੋ", hi: "मेनू बंद करें" },
  "Close search": { pa: "ਖੋਜ ਬੰਦ ਕਰੋ", hi: "खोज बंद करें" },
  Menu: { pa: "ਮੀਨੂ", hi: "मेनू" },
  "Website language": { pa: "ਵੈੱਬਸਾਈਟ ਦੀ ਭਾਸ਼ਾ", hi: "वेबसाइट की भाषा" },
  "Punjabi charts": { pa: "ਪੰਜਾਬੀ ਚਾਰਟ", hi: "पंजाबी चार्ट" },
  "Hindi charts": { pa: "ਹਿੰਦੀ ਚਾਰਟ", hi: "हिंदी चार्ट" },
  "English charts": { pa: "ਅੰਗਰੇਜ਼ੀ ਚਾਰਟ", hi: "अंग्रेज़ी चार्ट" },
  "Join Free": { pa: "ਮੁਫ਼ਤ ਜੁੜੋ", hi: "मुफ़्त जुड़ें" },
  "Sign in": { pa: "ਸਾਈਨ ਇਨ", hi: "साइन इन" },
  "Join the Dot Punjab Club — Free": { pa: "ਡੌਟ ਪੰਜਾਬ ਕਲੱਬ ਨਾਲ ਮੁਫ਼ਤ ਜੁੜੋ", hi: "डॉट पंजाब क्लब से मुफ़्त जुड़ें" },
  "View all": { pa: "ਸਭ ਵੇਖੋ", hi: "सभी देखें" },
  "Watch all": { pa: "ਸਭ ਵੇਖੋ", hi: "सभी देखें" },
  "Read more": { pa: "ਹੋਰ ਪੜ੍ਹੋ", hi: "और पढ़ें" },
  "Watch now": { pa: "ਹੁਣੇ ਵੇਖੋ", hi: "अभी देखें" },
  Explore: { pa: "ਹੋਰ ਜਾਣੋ", hi: "और जानें" },
  "Browse by language": { pa: "ਭਾਸ਼ਾ ਚੁਣੋ", hi: "भाषा चुनें" },

  // Homepage sections
  "Latest Headlines": { pa: "ਤਾਜ਼ਾ ਸੁਰਖ਼ੀਆਂ", hi: "ताज़ा सुर्ख़ियाँ" },
  "Dot Punjab Weekly Picks": { pa: "ਡੌਟ ਪੰਜਾਬ ਹਫ਼ਤਾਵਾਰੀ ਚੋਣ", hi: "डॉट पंजाब साप्ताहिक पसंद" },
  "Top Movies This Week": { pa: "ਇਸ ਹਫ਼ਤੇ ਦੀਆਂ ਟੌਪ ਫ਼ਿਲਮਾਂ", hi: "इस हफ़्ते की टॉप फ़िल्में" },
  "Punjabi Pick": { pa: "ਪੰਜਾਬੀ ਚੋਣ", hi: "पंजाबी पसंद" },
  "View Punjabi Top 5": { pa: "ਪੰਜਾਬੀ ਟੌਪ 5 ਵੇਖੋ", hi: "पंजाबी टॉप 5 देखें" },
  "Now Showing": { pa: "ਹੁਣ ਚੱਲ ਰਹੀਆਂ", hi: "अभी दिखाई जा रही" },
  "Weekly Picks": { pa: "ਹਫ਼ਤਾਵਾਰੀ ਚੋਣ", hi: "साप्ताहिक पसंद" },
  "Hindi Pick": { pa: "ਹਿੰਦੀ ਚੋਣ", hi: "हिंदी पसंद" },
  "English Pick": { pa: "ਅੰਗਰੇਜ਼ੀ ਚੋਣ", hi: "अंग्रेज़ी पसंद" },
  "View Hindi Top 5": { pa: "ਹਿੰਦੀ ਟੌਪ 5 ਵੇਖੋ", hi: "हिंदी टॉप 5 देखें" },
  "View English Top 5": { pa: "ਅੰਗਰੇਜ਼ੀ ਟੌਪ 5 ਵੇਖੋ", hi: "अंग्रेज़ी टॉप 5 देखें" },
  Advertisement: { pa: "ਇਸ਼ਤਿਹਾਰ", hi: "विज्ञापन" },
  Sponsored: { pa: "ਸਪਾਂਸਰਡ", hi: "प्रायोजित" },
  "Movie of the Week": { pa: "ਹਫ਼ਤੇ ਦੀ ਫ਼ਿਲਮ", hi: "हफ़्ते की फ़िल्म" },
  "Latest Reels & Shorts": { pa: "ਤਾਜ਼ਾ ਰੀਲਾਂ ਤੇ ਸ਼ਾਰਟਸ", hi: "ताज़ा रील्स और शॉर्ट्स" },
  "Watch on Instagram": { pa: "Instagram ’ਤੇ ਵੇਖੋ", hi: "Instagram पर देखें" },
  "Watch on Facebook": { pa: "Facebook ’ਤੇ ਵੇਖੋ", hi: "Facebook पर देखें" },
  "Watch on YouTube": { pa: "YouTube ’ਤੇ ਵੇਖੋ", hi: "YouTube पर देखें" },
  "Latest Videos": { pa: "ਤਾਜ਼ਾ ਵੀਡੀਓ", hi: "ताज़ा वीडियो" },
  "More from Punjab": { pa: "ਪੰਜਾਬ ਤੋਂ ਹੋਰ", hi: "पंजाब से और" },
  "More from India": { pa: "ਭਾਰਤ ਤੋਂ ਹੋਰ", hi: "भारत से और" },
  "More from World": { pa: "ਦੁਨੀਆ ਤੋਂ ਹੋਰ", hi: "दुनिया से और" },
  "Entertainment Top 5": { pa: "ਮਨੋਰੰਜਨ ਟੌਪ 5", hi: "मनोरंजन टॉप 5" },
  Punjabi: { pa: "ਪੰਜਾਬੀ", hi: "पंजाबी" },
  Hindi: { pa: "ਹਿੰਦੀ", hi: "हिंदी" },
  English: { pa: "ਅੰਗਰੇਜ਼ੀ", hi: "अंग्रेज़ी" },
  Movies: { pa: "ਫ਼ਿਲਮਾਂ", hi: "फ़िल्में" },
  Songs: { pa: "ਗੀਤ", hi: "गाने" },
  Movie: { pa: "ਫ਼ਿਲਮ", hi: "फ़िल्म" },
  "Rankings are chosen by Dot Punjab editors and are never sold. Audience favourites are shown separately.": {
    pa: "ਦਰਜਾਬੰਦੀ ਡੌਟ ਪੰਜਾਬ ਦੇ ਸੰਪਾਦਕ ਚੁਣਦੇ ਹਨ ਅਤੇ ਇਹ ਕਦੇ ਵੇਚੀ ਨਹੀਂ ਜਾਂਦੀ। ਦਰਸ਼ਕਾਂ ਦੀ ਪਸੰਦ ਵੱਖਰੀ ਦਿਖਾਈ ਜਾਂਦੀ ਹੈ।",
    hi: "रैंकिंग डॉट पंजाब के संपादक चुनते हैं और यह कभी बेची नहीं जाती। दर्शकों की पसंद अलग से दिखाई जाती है।",
  },
  "Entertainment Buzz": { pa: "ਮਨੋਰੰਜਨ ਚਰਚਾ", hi: "मनोरंजन चर्चा" },

  // Club
  "Free membership": { pa: "ਮੁਫ਼ਤ ਮੈਂਬਰਸ਼ਿਪ", hi: "मुफ़्त सदस्यता" },
  "Join the Dot Punjab Club": { pa: "ਡੌਟ ਪੰਜਾਬ ਕਲੱਬ ਨਾਲ ਜੁੜੋ", hi: "डॉट पंजाब क्लब से जुड़ें" },
  "Save stories. Build your watchlist. Get the weekly digest. Always free.": {
    pa: "ਖ਼ਬਰਾਂ ਸੰਭਾਲੋ। ਆਪਣੀ ਵਾਚਲਿਸਟ ਬਣਾਓ। ਹਫ਼ਤਾਵਾਰੀ ਡਾਇਜੈਸਟ ਪਾਓ। ਹਮੇਸ਼ਾ ਮੁਫ਼ਤ।",
    hi: "ख़बरें सहेजें। अपनी वॉचलिस्ट बनाएँ। साप्ताहिक डाइजेस्ट पाएँ। हमेशा मुफ़्त।",
  },
  "Saved stories": { pa: "ਸੰਭਾਲੀਆਂ ਖ਼ਬਰਾਂ", hi: "सहेजी गई ख़बरें" },
  "Keep news and videos to read or watch later, on any device.": {
    pa: "ਖ਼ਬਰਾਂ ਅਤੇ ਵੀਡੀਓ ਬਾਅਦ ਵਿੱਚ ਪੜ੍ਹਨ ਜਾਂ ਵੇਖਣ ਲਈ ਸੰਭਾਲੋ, ਕਿਸੇ ਵੀ ਡਿਵਾਈਸ ’ਤੇ।",
    hi: "ख़बरें और वीडियो बाद में पढ़ने या देखने के लिए सहेजें, किसी भी डिवाइस पर।",
  },
  "Personal watchlist": { pa: "ਨਿੱਜੀ ਵਾਚਲਿਸਟ", hi: "निजी वॉचलिस्ट" },
  "Build your own list from our weekly movie picks.": {
    pa: "ਸਾਡੀ ਹਫ਼ਤਾਵਾਰੀ ਫ਼ਿਲਮ ਚੋਣ ਵਿੱਚੋਂ ਆਪਣੀ ਸੂਚੀ ਬਣਾਓ।",
    hi: "हमारी साप्ताहिक फ़िल्म पसंद से अपनी सूची बनाएँ।",
  },
  "Weekly digest": { pa: "ਹਫ਼ਤਾਵਾਰੀ ਡਾਇਜੈਸਟ", hi: "साप्ताहिक डाइजेस्ट" },
  "An optional email with the week’s best stories. Only if you ask for it.": {
    pa: "ਹਫ਼ਤੇ ਦੀਆਂ ਵਧੀਆ ਖ਼ਬਰਾਂ ਵਾਲੀ ਵਿਕਲਪਿਕ ਈਮੇਲ — ਸਿਰਫ਼ ਤੁਹਾਡੇ ਕਹਿਣ ’ਤੇ।",
    hi: "हफ़्ते की बेहतरीन ख़बरों वाला वैकल्पिक ईमेल — सिर्फ़ आपके कहने पर।",
  },

  // Footer
  Sections: { pa: "ਸੈਕਸ਼ਨ", hi: "सेक्शन" },
  "Watch & Listen": { pa: "ਵੇਖੋ ਤੇ ਸੁਣੋ", hi: "देखें और सुनें" },
  Policies: { pa: "ਨੀਤੀਆਂ", hi: "नीतियाँ" },
  "About Us": { pa: "ਸਾਡੇ ਬਾਰੇ", hi: "हमारे बारे में" },
  Contact: { pa: "ਸੰਪਰਕ", hi: "संपर्क" },
  "Send a Story": { pa: "ਖ਼ਬਰ ਭੇਜੋ", hi: "ख़बर भेजें" },
  "Advertise With Us": { pa: "ਸਾਡੇ ਨਾਲ ਇਸ਼ਤਿਹਾਰ ਦਿਓ", hi: "हमारे साथ विज्ञापन दें" },
  "Privacy Policy": { pa: "ਪਰਦੇਦਾਰੀ ਨੀਤੀ", hi: "गोपनीयता नीति" },
  "Terms & Conditions": { pa: "ਨਿਯਮ ਤੇ ਸ਼ਰਤਾਂ", hi: "नियम और शर्तें" },
  "Corrections Policy": { pa: "ਸੁਧਾਰ ਨੀਤੀ", hi: "सुधार नीति" },
  "© 2026 Dot Punjab TV. All rights reserved.": {
    pa: "© 2026 ਡੌਟ ਪੰਜਾਬ ਟੀਵੀ। ਸਾਰੇ ਹੱਕ ਰਾਖਵੇਂ ਹਨ।",
    hi: "© 2026 डॉट पंजाब टीवी। सर्वाधिकार सुरक्षित।",
  },
  "Official contact details to be supplied by Dot Punjab TV.": {
    pa: "ਅਧਿਕਾਰਤ ਸੰਪਰਕ ਵੇਰਵੇ ਡੌਟ ਪੰਜਾਬ ਟੀਵੀ ਵੱਲੋਂ ਦਿੱਤੇ ਜਾਣਗੇ।",
    hi: "आधिकारिक संपर्क विवरण डॉट पंजाब टीवी द्वारा दिए जाएँगे।",
  },
  "Advertisements and sponsored content are always labelled.": {
    pa: "ਇਸ਼ਤਿਹਾਰਾਂ ਅਤੇ ਸਪਾਂਸਰਡ ਸਮੱਗਰੀ ਉੱਤੇ ਹਮੇਸ਼ਾ ਨਿਸ਼ਾਨ ਹੁੰਦਾ ਹੈ।",
    hi: "विज्ञापन और प्रायोजित सामग्री पर हमेशा लेबल होता है।",
  },
  "Back to top": { pa: "ਉੱਪਰ ਜਾਓ", hi: "ऊपर जाएँ" },
};

/** Plain-string translation, for attributes (placeholder, aria-label) in client components. */
export function tr(text: string, locale: Locale): string {
  if (locale === "en") return text;
  return dict[text]?.[locale] ?? text;
}
