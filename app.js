/* Static-hosting support: use the Python API when present, otherwise read data/konso-guide.json */
let staticGuidePromise;
async function fromStaticGuide(fromGuide) {
  staticGuidePromise ??= fetch("data/konso-guide.json").then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); });
  return fromGuide(await staticGuidePromise);
}
async function apiOrStatic(apiUrl, fromGuide) {
  // Static hosts (e.g. GitHub Pages) have no API — go straight to the local
  // JSON file so the browser does not log 404 errors for /api/* requests.
  if (!["localhost", "127.0.0.1", "::1"].includes(location.hostname)) return fromStaticGuide(fromGuide);
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (apiError) {
    return fromStaticGuide(fromGuide);
  }
}

const storyData = {
  villages: {
    title: { en: "Built to<br><em>belong.</em>", am: "በአንድነት<br><em>የተገነባ።</em>", om: "Waliin jiraachuuf<br><em>ijaarrame.</em>" },
    description: {
      en: "Konso villages are traditionally enclosed by stone walls, with pathways that bring neighbors together. Each settlement reflects generations of shared building and community life.",
      am: "በኮንሶ ባህላዊ መንደሮች በድንጋይ ግንቦች ይከበባሉ፤ መንገዶቻቸውም ጎረቤቶችን ያገናኛሉ። እያንዳንዱ ሰፈር የትውልዶችን የጋራ ግንባታና ማኅበራዊ ሕይወት ያንጸባርቃል።",
      om: "Gandoonni aadaa Konsoo dallaa dhagaa tiin marfamu; daandiiwwanis olloota walitti fidu. Qubsumi tokkoon tokkoon isaanii ijaarsa waliinii fi jireenya hawaasaa dhaloota hedduu calaqqisiisu."
    },
    image: "images/commons/commons-traditional-settlement-in-the-konso-cultural-landscape-jpg-4c58347b.webp",
    alt: { en: "A traditional settlement in the Konso Cultural Landscape", am: "በኮንሶ የባህል መልክዓ ምድር ያለ ባህላዊ ሰፈር", om: "Qubsuma aadaa Konsoo keessa jiru" }
  },
  terraces: {
    title: { en: "Cultivated<br><em>with care.</em>", am: "በጥንቃቄ<br><em>የታረሰ መሬት።</em>", om: "Of eeggannoodhaan<br><em>qotame.</em>" },
    description: {
      en: "Stone terraces contour the hillsides, helping protect soil and make farming possible on steep ground. Their upkeep reflects a long tradition of cooperation and knowledge passed between generations.",
      am: "የድንጋይ እርከኖች የኮረብታውን ቁልቁለት ተከትለው አፈርን ከመሸርሸር ይጠብቃሉ፤ በቁልቁለት ላይ እርሻ እንዲቻልም ያግዛሉ። ጥገናቸው የትብብርና ከትውልድ ወደ ትውልድ የሚተላለፍ እውቀት ውጤት ነው።",
      om: "Tarrisiiwwan dhagaa cinaacha gaaraa hordofu; biyyoo dhiqamuu irraa eegu, lafa olka’aa irrattis qonnaaf mijataa godhu. Suphaan isaanii tumsa fi beekumsa dhalootaa tiin dabarfamu calaqqisiisa."
    },
    image: "images/commons/commons-agricultural-terraces-in-the-konso-cultural-landscape-jpg-06ca8126.webp",
    alt: { en: "Traditional agricultural terraces in the Konso Cultural Landscape", am: "በኮንሶ የባህል መልክዓ ምድር ያሉ ባህላዊ የእርሻ እርከኖች", om: "Tarrisiiwwan qonnaa aadaa Konsoo keessa jiran" }
  },
  heritage: {
    title: { en: "A culture<br><em>in motion.</em>", am: "ሕያው<br><em>ባህል።</em>", om: "Aadaa<br><em>jijjiiramaa.</em>" },
    description: {
      en: "Konso heritage is carried through community life, local knowledge and a strong relationship with the land. It is not only something preserved; it continues to be made by the people who call this place home.",
      am: "የኮንሶ ቅርስ በማኅበረሰብ ሕይወት፣ በአካባቢያዊ እውቀትና ከመሬት ጋር ባለው ጠንካራ ግንኙነት ይቀጥላል። የተጠበቀ ታሪክ ብቻ ሳይሆን፣ ይህን ቦታ ቤታቸው በሚሉ ሰዎች ዛሬም እየተፈጠረ ያለ ባህል ነው።",
      om: "Dhaalli Konsoo jireenya hawaasaa, beekumsa naannoo fi hariiroo cimaa lafa waliin qabuun jiraata. Wanti eegame qofa miti; aadaan namoota bakka kana mana isaanii jedhaniin ammallee bocamaa jira."
    },
    image: "images/commons/commons-traditional-konso-village-on-a-hillside-ethiopia-jpg-7a594147.webp",
    alt: { en: "Traditional Konso village built on a hillside", am: "በኮረብታ ላይ የተገነባ ባህላዊ የኮንሶ መንደር", om: "Ganda aadaa Konsoo gaara irratti ijaarame" }
  }
};

const amharicCopy = {
  html: {
    "#hero-title": "የኮንሶን<br>አስደናቂ ስፍራዎች ያግኙ",
    "#landscape-title": "አስደናቂ ስፍራ፣<br><em>በጋራ የተፈጠረ።</em>",
    "#places-title": "ቦታዎችም<br><em>የታሪኩ አካል ናቸው።</em>",
    ".map-copy h3": "ኮንሶ፣<br>በደቡባዊ ደጋማ አካባቢ።",
    ".culture-intro h2": "ባህል ወደፊት<br><em>ይተላለፋል።</em>",
    "#photo-title": "የዕለት ተዕለት<br><em>ሕይወት በቅርብ።</em>",
    "#visit-title": "በጉጉት<br><em>ይጓዙ።</em>"
  },
  text: {
    ".site-nav a[href=\"#places\"]:not(.nav-drop-toggle)": "ቦታዎች",
    ".site-nav a[href=\"#culture\"]": "ባህልና ዕለታዊ ሕይወት",
    ".site-nav a[href=\"#people\"]": "ሕዝቡ",
    ".site-nav a[href=\"#heritage\"]": "ቅርስ",
    ".site-nav a[href=\"#getting-there\"]": "እንዴት መድረስ",
    ".site-nav a[href=\"#map\"]": "ካርታ",
    ".site-nav a[href=\"#gallery\"]": "ጋለሪ",
    ".site-nav a[href=\"#contact\"]": "ያግኙን",
    ".site-nav a[href=\"#visit\"]:not(.nav-cta):not(.nav-drop-toggle)": "ጉብኝት ያቅዱ",
    ".site-nav a[href=\"#karat\"]": "ካራትና ማረፊያ",
    ".site-nav a[href=\"about.html\"]": "ስለ ኮንሶ",
    ".hero-intro": "ኮንሶን ያግኙ፤ የድንጋይ እርከኖች፣ በአንድነት የሚኖሩ መንደሮች እና ከትውልድ የተላለፈ እውቀት ታሪክን የሚናገሩበት ስፍራ።",
    ".large-copy": "ለዘመናት የኮንሶ ማኅበረሰቦች ቁልቁለታማ ኮረብታዎችን ወደ ለም የእርሻ መሬት ቀይረዋል፤ አፈርንና ትውስታን የሚጠብቁ እርከኖችንና የድንጋይ ግንቦችን ገንብተዋል።",
    ".body-copy": "አንዳንድ የእርከን ግንቦች እስከ አምስት ሜትር ከፍታ ይደርሳሉ። ደረቅ የድንጋይ ግንቦች አፈርን ይይዛሉ፣ ውሃን ያስተዳድራሉ፣ በቁልቁለት ላይ እርሻንም ይደግፋሉ።",
    ".places-heading > p": "የኮንሶ ቅርስ አንድ ሐውልት ብቻ አይደለም። በሰዎች የሚኖሩባቸውን በግንብ የተከበቡ ሰፈሮች፣ የእርሻ መሬቶች፣ የጋራ ስፍራዎችና የተጠበቁ ደኖችን የሚያገናኝ ሕያው መልክዓ ምድር ነው። የዩኔስኮ ገጽታ እነዚህን አካላት በኮንሶ ደጋማ አካባቢ አንድ ላይ ያገናኛል።",
    ".map-copy .eyebrow": "አቅጣጫ ይወቁ",
    ".map-copy > p:not(.eyebrow)": "ይህ ካርታ አጠቃላይ አቅጣጫ ለማወቅ ብቻ ነው። የግል ቤቶችን፣ የሥነ ሥርዓት ስፍራዎችን ወይም ሁሉንም የማኅበረሰብ መንገዶችን አያሳይም። ከአካባቢው አስጎብኚ ጋር መድረሻዎችንና የመግቢያ ፈቃድን ያረጋግጡ።",
    ".map-copy small": "የካርታ © Google",
    ".culture-intro > p:last-child": "እነዚህ የሕያው ባህል የተያያዙ ክፍሎች ናቸው። ልምዶች በማኅበረሰቦች መካከል ይለያያሉ፣ ከጊዜ ጋርም ይለወጣሉ፤ ትርጉማቸውን በተሻለ የሚያውቁት የኮንሶ ሕዝብ ነው።",
    ".photo-heading > p": "የጌሰርጊዮ የተቀረጹ ኮረብታዎች፣ በድንጋይ የተከበቡ መንደሮች፣ የገበያ እይታዎችና የማኅበረሰብ ሕይወት የሚካሄድባቸው ስፍራዎች። ፎቶውን ለማስፋትና ምንጩንና ፈቃዱን ለማረጋገጥ ይክፈቱ።",
    ".planner-heading h3": "ለግኝት ጊዜ ይተዉ።",
    ".planner-intro": "ይህ የመነሻ እቅድ ነው፣ የተወሰነ ጉብኝት አይደለም። የቀኑን እቅድ ከአካባቢው አስጎብኚና ከማኅበረሰቡ ፈቃድ ጋር ያስተካክሉ።",
    ".visitor-heading p:last-child": "ጉብኝትዎን በአክብሮት ለማድረግ ጥቂት ተግባራዊ ማስታወሻዎች።",
    ".visit-copy > p": "የጉብኝት ቀን ብዛት ይምረጡ፤ ከዚያ እቅዱን ከፍላጎትዎ ጋር ያስማሙ።",
    ".footer-tagline": "በደቡባዊ ኢትዮጵያ የሚገኝ ሕያው የባህል መልክዓ ምድር።"
  },
  first: {
    ".hero-actions > .text-link": "መልክዓ ምድሩን ይወቁ ",
    ".section-heading > .eyebrow": "መልክዓ ምድሩ",
    ".landscape-body > a": "ኮንሶን ይበልጥ ይወቁ ",
    ".places-heading > div .eyebrow": "የቦታ መመሪያ",
    ".map-copy > a": "በጉግል ማፕስ ይክፈቱ ",
    ".culture-intro > .eyebrow": "ባህልና ዕለታዊ ሕይወት",
    ".photo-heading .eyebrow": "ኮንሶ በፎቶ",
    ".planner-heading .eyebrow": "የጉብኝት እቅድ",
    ".story-content > .eyebrow": "ዝርዝሩን ይመልከቱ",
    ".visit-topline .eyebrow": "ጉዞውን ያቅዱ",
    ".visit-copy .visit-button": "ስለ ኮንሶ በዩኔስኮ ያንብቡ ",
    ".visit-copy .visit-source": "የዩኔስኮ የቦታ ካርታዎች ",
    "#download-plan": "እቅዱን ያውርዱ ",
  },
  lists: {
    ".place-entry h3": ["Karat", "Gamole", "Mecheke", "Buso", "የፓሌታ ሰፈሮች", "እርከኖችና ውሃ", "ደኖች፣ መቅደሶችና ትውስታ", "ጌሰርጊዮ (“New York”)"],
    ".place-entry p": [
      "በኮንሶ ጉብኝት ለመጀመር የሚያግዝ ዋና ከተማ ነው። ከመነሳትዎ በፊት ስለ አስጎብኚዎች፣ ትራንስፖርትና የመድረሻ ሁኔታ በአካባቢው ይጠይቁ።",
      "በዩኔስኮ የፎቶ ማህደር ውስጥ የእርከን ጥገና ምሳሌ ሆኖ የተጠቀሰ ቦታ ነው፤ ቅርሱ ዛሬም በሥራ ላይ እንዳለ ያሳያል።",
      "በድንጋይ ግንቦች፣ በሮችና በሞራዎች የሚታወቅ በግንብ የተከበበ ሰፈር (ፓሌታ) ነው። የቅርስ መዝገቡ ዋናውን የኮንሶ ሹመት ሰነድ ይጠቅሳል።",
      "በታተሙ የጉዞ ማጣቀሻዎች ውስጥ የተጠቀሰ የኮንሶ መንደር ነው። የካርታ ምልክቶችን አጠቃላይ አቅጣጫ ለማወቅ ብቻ ይጠቀሙ፤ መድረሻንና ፈቃድን ከአካባቢው አስጎብኚ ጋር ያረጋግጡ።",
      "በከፍተኛ ቦታዎች የተመሠረቱ በግንብ የተከበቡ ሰፈሮች ናቸው። ግንቦቻቸው፣ መንገዶቻቸውና ሞራዎቻቸው የማኅበረሰብ ሕይወት ማዕከላት ናቸው፤ ከተሞቹ አሁንም የሰዎች መኖሪያ ናቸው።",
      "የድንጋይ ደረቅ ግንቦች ኮረብታዎችን ተከትለው አፈርን ከመሸርሸር ይጠብቃሉ፣ ውሃንም ለማስተዳደር ያግዛሉ። በጋራ የተሠሩ የውሃ ማጠራቀሚያዎች (ሃርዳ) የዚህ ሕያው ሥርዓት ክፍል ናቸው።",
      "ባህላዊ ደኖች፣ መቅደሶችና የመቃብር ቦታዎች የቅርሱ አካል ናቸው። አንዳንዶቹ ስሱ ወይም የተገደቡ ስፍራዎች ናቸው፤ አድራሻቸውን የአካባቢ ጠባቂዎች ሲፈቅዱ ብቻ ይወቁ።",
      "ጌሰርጊዮ በመሬት መሸርሸር በተቀረጹ ከፍ ያሉ የአፈር ምሰሶዎች ይታወቃል። ቅርጻቸው የከተማ ሰማይ ጠቀስ ሕንጻዎችን ስለሚያስታውስ “New York” የሚል ቅጽል ስም አላቸው። የአካባቢ መድረሻንና ፈቃድን ከአስጎብኚ ጋር ያረጋግጡ።"
    ],
  },
  placeLinkLabels: ["Karat በካርታ ይፈልጉ", "በዩኔስኮ የGamole ፎቶዎችን ይመልከቱ", "ስለ Mecheke ያንብቡ", "Buso በካርታ ይፈልጉ", "የዩኔስኮ ካርታዎችን ይመልከቱ", "ስለ እርከኖች በዩኔስኮ ያንብቡ", "ስለ ቅዱሳን ስፍራዎች ያንብቡ", "ስለ ጌሰርጊዮ New York ያንብቡ"],
  photoCategories: ["ጌሰርጊዮ · ኒው ዮርክ", "እርከኖች", "የትውልድ ዛፍ", "ቤቶችና ግቢዎች", "ምግብና ገበያ", "ጥጥና የእጅ ሥራ", "የኮንሶ ባህላዊ መልክዓ ምድር", "የመንደር መግቢያዎች", "የድሮ መንገዶች", "የገበያ ቀን", "የማኅበረሰብ ስብሰባ ቦታዎች"],
  photoTitles: ["የጌሰርጊዮ የአፈር ምሰሶዎች", "ድንጋይ ወደ እርሻ መሬት", "በኮንሶ መንደር ውስጥ የትውልድ ዛፍ", "በቤተሰብ ግቢ ውስጥ ያሉ ቤቶች", "በገበያ ላይ ማሽላ", "ጥጥን በእጅ ማሽከርከር", "የኮንሶ ባህላዊ መልክዓ ምድር ውስጥ የአካባቢው ማኅበረሰቦች", "በድንጋይ በር ውስጥ ማለፍ", "ማኅበረሰቡን የሚያገናኙ መንገዶች", "በካራት ዕለታዊ ገበያ", "በኮንሶ የመንደር አደባባይ"],
  photoAlts: ["በጌሰርጊዮ ያሉ በመሬት መሸርሸር የተፈጠሩ የአፈር ምሰሶዎችና ገደሎች", "በኮንሶ የባህል መልክዓ ምድር ያሉ ባህላዊ የእርሻ እርከኖች", "የኮንሶ የትውልድ ዛፍና በዙሪያው ያሉ የመንደር ሕንጻዎች", "በኮንሶ የቤተሰብ ግቢ ውስጥ ያሉ ቤቶች", "በኮንሶ ገበያ ያለ ማሽላ", "የኮንሶ ሴት ጥጥ በእጅ ስታሽከረክር", "በኮንሶ ባህላዊ መልክዓ ምድር ውስጥ የአካባቢው ማኅበረሰቦች", "በባህላዊ የኮንሶ መንደር ያለ የድንጋይ መግቢያ", "በኮንሶ መንደር ያለ ጠባብ የድንጋይ መንገድ", "በካራት ከተማ ያለ ገበያ", "በኮንሶ ያለ ክፍት የመንደር አደባባይ"],
  photoFilters: ["ሁሉም ፎቶዎች", "መልክዓ ምድር", "ሕንጻዎች", "ምግብና ገበያ", "ሰዎችና ሙያ"],
  plannerOptions: ["አንድ ቀን", "ሁለት ቀን"],
  storyTabs: ["መንደሮች", "እርከኖች", "ቅርስ"]
};

const storyTabs = [...document.querySelectorAll(".story-tab")];
const storyTitle = document.querySelector("#story-title");
const storyDescription = document.querySelector("#story-description");
const storyImage = document.querySelector("#story-image");
const storyPanel = document.querySelector("#story-panel");
const languageSelect = document.querySelector("#language-select");
const themeToggle = document.querySelector(".theme-toggle");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const photoViewer = document.querySelector("#photo-viewer");
const viewerImage = document.querySelector("#photo-viewer-image");
const viewerTitle = document.querySelector("#photo-viewer-title");
const viewerCount = document.querySelector("#photo-viewer-count");
const viewerPrev = document.querySelector(".photo-viewer-prev");
const viewerNext = document.querySelector(".photo-viewer-next");
let viewerList = [];
let viewerIndex = -1;
let lastPhotoTrigger = null;
const galleryStatus = document.querySelector("#gallery-status");
const plannerList = document.querySelector("#itinerary-list");
const plannerStatus = document.querySelector("#planner-status");
const pageTitle = document.title;
const pageDescription = document.querySelector('meta[name="description"]').content;
let selectedPhotoFilter = "all";
let selectedVisitDays = 1;
let currentItinerary = null;
let itineraryRequestId = 0;
let profileRequestId = 0;
let storySwitchTimer = 0;

/* Status copy follows the selected language, including Afaan Oromoo. */
const UI_TEXT = {
  itineraryLoading: {
    en: "Loading the visit outline…",
    am: "የጉብኝት እቅዱ በመጫን ላይ ነው…",
    om: "Qabxiiwwan daawwannaa qophaa'uu jiru…"
  },
  itineraryError: {
    en: "The visit outline could not be loaded. Please refresh the page.",
    am: "የጉብኝት እቅዱን መጫን አልተቻለም። እባክዎ ገጹን ያድሱ።",
    om: "Qabxiiwwan daawwannaa hin argamne. Maaloo fuula haallaqaa'i."
  },
  profileLoading: {
    en: "Loading the Konso people profile…",
    am: "የኮንሶ ሕዝብ መገለጫ በመጫን ላይ ነው…",
    om: "Odeeffannoo uummata Konsoo qophaa'uu jira…"
  },
  profileError: {
    en: "The Konso people profile could not be loaded. Please refresh the page.",
    am: "የኮንሶ መገለጫውን መጫን አልተቻለም። እባክዎ ገጹን ያድሱ።",
    om: "Odeeffannoo uummata Konsoo hin argamne. Maaloo fuula haallaqaa'i."
  },
  outlineNotReady: {
    en: "The visit outline is not ready to download.",
    am: "የጉብኝት እቅዱ ገና አልተጫነም።",
    om: "Qabxiiwwan daawwannaa buufuuf qophaa'iin jiran."
  },
  outlineDownloaded: {
    en: "Visit outline downloaded.",
    am: "የጉብኝት እቅድ ወርዷል።",
    om: "Qabxiiwwan daawwannaa buufataniiru."
  },
  outlineHeading: {
    en: (days) => `Visit Konso: ${days}-day outline`,
    am: (days) => `የኮንሶ ${days} ቀን የጉብኝት እቅድ`,
    om: (days) => `Daawwannaa Konsoo — qabxiiwwan guyyaa ${days}`
  },
  outlineNote: {
    en: "Confirm routes and access with a local guide.",
    am: "መንገዶችንና የመድረሻ ፈቃድን ከአካባቢው አስጎብኚ ጋር ያረጋግጡ።",
    om: "Karaa fi seensaa qajeelcha naannoo waliin mirkaneeffadhu."
  },
  galleryCount: {
    en: (shown, total) => `Showing ${shown} of ${total} photographs`,
    am: (shown, total) => `${shown} ከ${total} ፎቶዎች ይታያሉ`,
    om: (shown, total) => `Suuraa ${shown} / ${total} agarsiifama`
  },
  viewerPrev: {
    en: "Previous photograph",
    am: "ቀዳሚ ፎቶ",
    om: "Suuraa duraa"
  },
  viewerNext: {
    en: "Next photograph",
    am: "ቀጣይ ፎቶ",
    om: "Suuraa itti aanu"
  }
};

function uiText(key, language, ...args) {
  const entry = UI_TEXT[key];
  const value = entry[language] ?? entry.en;
  return typeof value === "function" ? value(...args) : value;
}

function firstText(element) {
  if (!element) return "";
  return [...element.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim())?.textContent ?? "";
}

function setFirstText(element, value) {
  if (!element) return;
  const textNode = [...element.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
  if (textNode) textNode.textContent = value;
  else element.textContent = value;
}

function readPreference(key, fallback) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch (error) {
    console.warn("Could not read the saved site preference.", error);
    return fallback;
  }
}

function writePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn("Could not save the site preference.", error);
  }
}

function saveOriginals(copy) {
  const saved = { html: {}, text: {}, first: {}, lists: {}, photoCategories: [], photoTitles: [], photoFilters: [], plannerOptions: [] };
  Object.keys(copy.html).forEach((selector) => {
    const element = document.querySelector(selector);
    if (element) saved.html[selector] = element.innerHTML;
  });
  Object.keys(copy.text).forEach((selector) => {
    const element = document.querySelector(selector);
    if (element) saved.text[selector] = element.textContent;
  });
  Object.keys(copy.first).forEach((selector) => {
    const element = document.querySelector(selector);
    if (element) saved.first[selector] = firstText(element);
  });
  Object.keys(copy.lists).forEach((selector) => { saved.lists[selector] = [...document.querySelectorAll(selector)].map((element) => element.textContent); });
  saved.photoCategories = [...document.querySelectorAll(".photo-category")].map((element) => element.textContent);
  saved.photoTitles = [...document.querySelectorAll(".photo-card strong")].map((element) => element.textContent);
  saved.photoFilters = [...document.querySelectorAll(".photo-filter")].map((element) => element.textContent);
  saved.plannerOptions = [...document.querySelectorAll(".planner-option")].map((element) => element.textContent);
  saved.placeLinkLabels = [...document.querySelectorAll(".place-entry > a")].map((element) => element.getAttribute("aria-label"));
  return saved;
}

const englishCopy = saveOriginals(amharicCopy);

function refreshMenuLabel() {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  const language = document.documentElement.lang;
  menuToggle.setAttribute("aria-label", language === "am"
    ? (isOpen ? "ምናሌውን ዝጋ" : "ምናሌውን ክፈት")
    : language === "om" ? (isOpen ? "Baafata cufi" : "Baafata bani")
    : (isOpen ? "Close navigation" : "Open navigation"));
}

function setLanguage(language) {
  window.omRestore?.();
  const copy = language === "am" ? amharicCopy : englishCopy;
  document.documentElement.lang = language;
  document.title = language === "am" ? "ኮንሶ — ቦታዎች፣ ሕዝብና ሕያው ቅርስ" : pageTitle;
  document.querySelector('meta[name="description"]').content = language === "am"
    ? "የኮንሶ ሕዝብ ቦታዎችን፣ ቋንቋን፣ ባህሎችንና ሕያው የባህል መልክዓ ምድርን ይወቁ።"
    : pageDescription;
  Object.entries(copy.html).forEach(([selector, value]) => {
    const element = document.querySelector(selector);
    if (element) element.innerHTML = value;
  });
  Object.entries(copy.text).forEach(([selector, value]) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  });
  Object.entries(copy.first).forEach(([selector, value]) => { setFirstText(document.querySelector(selector), value); });
  document.querySelectorAll("[data-home-en][data-home-am]").forEach((element) => {
    element.textContent = language === "am" ? element.dataset.homeAm : language === "om" && element.dataset.homeOm ? element.dataset.homeOm : element.dataset.homeEn;
  });
  document.querySelectorAll("[data-home-alt-en][data-home-alt-am]").forEach((image) => {
    image.alt = language === "am" ? image.dataset.homeAltAm : language === "om" && image.dataset.homeAltOm ? image.dataset.homeAltOm : image.dataset.homeAltEn;
  });
  Object.entries(copy.lists).forEach(([selector, values]) => {
    document.querySelectorAll(selector).forEach((element, index) => {
      if (selector === ".culture-entry a") setFirstText(element, values[index]);
      else element.textContent = values[index];
    });
  });
  if (language === "am") {
    document.querySelectorAll(".place-entry > a").forEach((element, index) => element.setAttribute("aria-label", copy.placeLinkLabels[index]));
  } else {
    document.querySelectorAll(".place-entry > a").forEach((element, index) => element.setAttribute("aria-label", copy.placeLinkLabels[index]));
  }
  document.querySelectorAll(".photo-category").forEach((element, index) => { element.dataset.en ??= element.textContent; element.textContent = (language === "am" ? copy.photoCategories[index] : undefined) ?? element.dataset.en; });
  document.querySelectorAll(".photo-card strong").forEach((element, index) => { element.dataset.en ??= element.textContent; element.textContent = (language === "am" ? copy.photoTitles[index] : undefined) ?? element.dataset.en; });
  document.querySelectorAll(".photo-card img").forEach((image, index) => {
    image.dataset.englishAlt ??= image.alt; image.alt = (language === "am" ? amharicCopy.photoAlts[index] : undefined) ?? image.dataset.englishAlt;
  });
  document.querySelectorAll(".photo-filter").forEach((button, index) => { button.textContent = copy.photoFilters[index]; });
  document.querySelectorAll(".planner-option").forEach((button, index) => { button.textContent = copy.plannerOptions[index]; });
  document.querySelector(".hero-image img").alt = language === "am"
    ? "በኮንሶ ባህላዊ መልክዓ ምድር የመንደር ፓኖራማ"
    : language === "om" ? "Ilaalcha bal’aa ganda aadaa Konsoo"
    : "Panoramic view of a traditional village in the Konso Cultural Landscape";
  storyTabs.forEach((tab, index) => setFirstText(tab, language === "am" ? amharicCopy.storyTabs[index] : ["Villages", "Terraces", "Heritage"][index]));
  languageSelect.value = language;
  languageSelect.setAttribute("aria-label", language === "am" ? "ቋንቋ" : language === "om" ? "Afaan" : "Language");
  siteNav.setAttribute("aria-label", language === "am" ? "ዋና ምናሌ" : language === "om" ? "Baafata ijoo" : "Main navigation");
  document.querySelector(".story-tabs").setAttribute("aria-label", language === "am" ? "የኮንሶ ገጽታዎችን ይወቁ" : language === "om" ? "Mata duree Konsoo baradhu" : "Explore Konso themes");
  document.querySelector(".photo-filters").setAttribute("aria-label", language === "am" ? "ፎቶዎችን በርዕስ ያጣሩ" : language === "om" ? "Suuraawwan hiri" : "Filter photographs");
  document.querySelector(".planner-options").setAttribute("aria-label", language === "am" ? "የጉብኝት ቀናትን ይምረጡ" : language === "om" ? "Dheerina daawwannaa filadhu" : "Choose a visit length");
  document.querySelector(".itinerary-list").setAttribute("aria-label", language === "am" ? "የጉብኝት አስተያየት እቅድ" : language === "om" ? "Qabxiiwwan daawwannaa" : "Suggested visit outline");
  document.querySelector(".photo-viewer-close").setAttribute("aria-label", language === "am" ? "ፎቶውን ዝጋ" : language === "om" ? "Suuraa cufi" : "Close photograph");
  if (viewerPrev) viewerPrev.setAttribute("aria-label", uiText("viewerPrev", language));
  if (viewerNext) viewerNext.setAttribute("aria-label", uiText("viewerNext", language));
  document.querySelector(".hero-pause").title = language === "am" ? "የስላይድ ትርኢቱን ያቁሙ" : language === "om" ? "Slideshow dhaabi" : "Pause slideshow";
  document.querySelector("#people-profile-intro").textContent = uiText("profileLoading", language);
  document.querySelector(".map-block iframe").title = language === "am" ? "በደቡባዊ ኢትዮጵያ የኮንሶ ደጋማ አካባቢ የሚገኘው የካራት ከተማ ካርታ" : language === "om" ? "Kaartaa magaalaa Kaaraatii baddaa Konsoo keessa, kibba Itoophiyaa" : "Map of Karat town in the Konso highlands, southern Ethiopia";
  document.querySelector(".back-top").setAttribute("aria-label", language === "am" ? "ወደ ላይ ይመለሱ" : language === "om" ? "Gara gubbaatti deebi'i" : "Back to top");
  if (language === "om" || language === "am") window.applyOromo?.(language);
  document.querySelectorAll(".photo-open").forEach((button) => {
    const alt = button.querySelector("img").alt;
    button.setAttribute("aria-label", language === "am" ? `ፎቶውን ይመልከቱ፦ ${alt}` : language === "om" ? `Suuraa ilaali: ${alt}` : `View photo: ${alt}`);
  });
  writePreference("konso-language", language);
  applyPhotoFilter(selectedPhotoFilter);
  renderItinerary();
  loadPeopleProfile(language);
  refreshStory();
  refreshMenuLabel();
  refreshThemeLabel();
}

function updateGalleryStatus() {
  if (!galleryStatus) return;
  const total = document.querySelectorAll(".photo-card").length;
  const shown = document.querySelectorAll(".photo-card:not([hidden])").length;
  const language = ["am", "om"].includes(document.documentElement.lang) ? document.documentElement.lang : "en";
  galleryStatus.textContent = uiText("galleryCount", language, shown, total);
}

function applyPhotoFilter(filter, animate = false) {
  selectedPhotoFilter = filter;
  const cards = [...document.querySelectorAll(".photo-card")];
  cards.forEach((card) => {
    card.hidden = filter !== "all" && card.dataset.photoCategory !== filter;
    if (animate && !card.hidden) card.classList.remove("is-entering");
  });
  if (animate) {
    /* One reflow for the whole grid instead of one per card. */
    void document.querySelector(".photo-grid")?.offsetWidth;
    let visibleIndex = 0;
    cards.forEach((card) => {
      if (card.hidden) return;
      card.style.animationDelay = `${Math.min(visibleIndex, 8) * 45}ms`;
      card.classList.add("is-entering");
      visibleIndex += 1;
    });
  }
  document.querySelectorAll(".photo-filter").forEach((button) => {
    const active = button.dataset.photoFilter === filter;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  updateGalleryStatus();
}

document.addEventListener("gallerychange", updateGalleryStatus);

async function renderItinerary() {
  const language = ["am", "om"].includes(document.documentElement.lang) ? document.documentElement.lang : "en";
  const requestId = ++itineraryRequestId;
  const downloadButton = document.querySelector("#download-plan");
  currentItinerary = null;
  downloadButton.disabled = true;
  plannerList.classList.add("is-loading");
  plannerStatus.classList.add("is-loading");
  plannerList.setAttribute("aria-busy", "true");
  plannerStatus.textContent = uiText("itineraryLoading", language);

  try {
    const payload = await apiOrStatic(`/api/itineraries?language=${language}&days=${selectedVisitDays}`, (g) => ({ language, days: selectedVisitDays, itinerary: g.itineraries[language][String(selectedVisitDays)] }));
    if (
      payload.language !== language ||
      payload.days !== selectedVisitDays ||
      !Array.isArray(payload.itinerary) ||
      !payload.itinerary.every((entry) => typeof entry.title === "string" && typeof entry.detail === "string")
    ) {
      throw new Error("Itinerary API returned an invalid response.");
    }
    if (requestId !== itineraryRequestId) return;

    currentItinerary = payload.itinerary;
    const items = currentItinerary.map(({ title, detail }, index) => {
    const item = document.createElement("li");
    const number = document.createElement("span");
    const copy = document.createElement("div");
    const heading = document.createElement("h4");
    const description = document.createElement("p");
    number.className = "itinerary-number";
    number.textContent = String(index + 1).padStart(2, "0");
    heading.textContent = title;
    description.textContent = detail;
    copy.append(heading, description);
    item.style.animationDelay = `${index * 55}ms`;
    item.append(number, copy);
    return item;
    });
    plannerList.replaceChildren(...items);
    downloadButton.disabled = false;
    plannerList.classList.remove("is-loading");
    plannerStatus.classList.remove("is-loading");
    plannerStatus.textContent = "";
  } catch (error) {
    if (requestId !== itineraryRequestId) return;
    console.error("Could not load the Konso itinerary.", error);
    plannerList.replaceChildren();
    plannerList.classList.remove("is-loading");
    plannerStatus.classList.remove("is-loading");
    plannerStatus.textContent = uiText("itineraryError", language);
  } finally {
    if (requestId === itineraryRequestId) plannerList.setAttribute("aria-busy", "false");
  }
}

async function loadPeopleProfile(language) {
  const profile = document.querySelector("#people-profile");
  const requestId = ++profileRequestId;
  profile.setAttribute("aria-busy", "true");

  try {
    const guide = await apiOrStatic(`/api/guide?language=${language}`, (g) => ({
      name: g.name[language], location: g.location[language], profileHeading: g.profileHeading[language], profileIntro: g.profileIntro[language],
      peopleProfile: g.peopleProfile.map((i) => ({ title: i.title[language], body: i.body[language] })),
      sources: g.sources,
    }));
    if (
      typeof guide.profileHeading !== "string" ||
      typeof guide.profileIntro !== "string" ||
      typeof guide.name !== "string" ||
      typeof guide.location !== "string" ||
      !Array.isArray(guide.peopleProfile) ||
      !guide.peopleProfile.every((item) => typeof item.title === "string" && typeof item.body === "string") ||
      !Array.isArray(guide.sources) ||
      !guide.sources.every((source) => {
        if (typeof source.title !== "string" || typeof source.url !== "string") return false;
        try {
          return new URL(source.url).protocol === "https:";
        } catch {
          return false;
        }
      })
    ) {
      throw new Error("Guide API returned an invalid response.");
    }
    if (requestId !== profileRequestId) return;

    document.querySelector("#people-profile-location").textContent = `${guide.name} · ${guide.location}`;
    document.querySelector("#people-profile-title").textContent = guide.profileHeading;
    document.querySelector("#people-profile-intro").textContent = guide.profileIntro;
    const cards = guide.peopleProfile.map(({ title, body }) => {
      const article = document.createElement("article");
      const heading = document.createElement("h4");
      const description = document.createElement("p");
      heading.textContent = title;
      description.textContent = body;
      article.append(heading, description);
      return article;
    });
    document.querySelector("#people-profile-grid").replaceChildren(...cards);

    const sourceLinks = guide.sources.map(({ title, url }) => {
      const link = document.createElement("a");
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = title;
      return link;
    });
    document.querySelector("#people-profile-sources").replaceChildren(...sourceLinks);
    document.querySelector("#people-profile-status").textContent = "";
  } catch (error) {
    if (requestId !== profileRequestId) return;
    console.error("Could not load the Konso people profile.", error);
    document.querySelector("#people-profile-status").textContent = uiText("profileError", language);
  } finally {
    if (requestId === profileRequestId) profile.setAttribute("aria-busy", "false");
  }
}

function visiblePhotoButtons() {
  return [...document.querySelectorAll(".photo-open")].filter((button) => {
    const card = button.closest(".photo-card");
    return !card || !card.hidden;
  });
}

/* Use the full-resolution file for the modal; thumbnails stay small and fast. */
function renderViewerPhoto() {
  const button = viewerList[viewerIndex];
  if (!button) return;
  const card = button.closest(".photo-card");
  const image = card.querySelector("img");
  viewerImage.src = image.dataset.full || image.src;
  viewerImage.alt = image.alt;
  viewerTitle.textContent = card.querySelector("strong").textContent;
  if (viewerCount) viewerCount.textContent = `${viewerIndex + 1} / ${viewerList.length}`;
  viewerImage.classList.remove("is-swapping");
  void viewerImage.offsetWidth;
  viewerImage.classList.add("is-swapping");
}

function showPhoto(button) {
  viewerList = visiblePhotoButtons();
  viewerIndex = viewerList.indexOf(button);
  if (viewerIndex < 0) return;
  lastPhotoTrigger = button;
  renderViewerPhoto();
  if (typeof photoViewer.showModal === "function") photoViewer.showModal();
  document.querySelector(".photo-viewer-close")?.focus();
}

function stepPhoto(direction) {
  if (!viewerList.length) return;
  viewerIndex = (viewerIndex + direction + viewerList.length) % viewerList.length;
  renderViewerPhoto();
}

function restorePhotoFocus() {
  if (lastPhotoTrigger && document.contains(lastPhotoTrigger)) lastPhotoTrigger.focus();
  lastPhotoTrigger = null;
}

function downloadItinerary() {
  const language = ["am", "om"].includes(document.documentElement.lang) ? document.documentElement.lang : "en";
  if (!currentItinerary) {
    plannerStatus.textContent = uiText("outlineNotReady", language);
    return;
  }
  const heading = uiText("outlineHeading", language, selectedVisitDays);
  const note = uiText("outlineNote", language);
  const content = [heading, "", ...currentItinerary.flatMap(({ title, detail }, index) => [`${index + 1}. ${title}`, `   ${detail}`]), "", note].join("\n");
  const file = new Blob([content], { type: "text/plain;charset=utf-8" });
  const downloadLink = document.createElement("a");
  const fileUrl = URL.createObjectURL(file);
  downloadLink.href = fileUrl;
  downloadLink.download = `konso-visit-outline-${selectedVisitDays}-day.txt`;
  document.body.append(downloadLink);
  downloadLink.click();
  downloadLink.remove();
  window.setTimeout(() => URL.revokeObjectURL(fileUrl), 1000);
  plannerStatus.textContent = uiText("outlineDownloaded", language);
}

function refreshStory() {
  const activeTab = storyTabs.find((tab) => tab.getAttribute("aria-selected") === "true") ?? storyTabs[0];
  const story = storyData[activeTab.dataset.story];
  const language = ["am", "om"].includes(document.documentElement.lang) ? document.documentElement.lang : "en";
  storyTitle.innerHTML = story.title[language];
  storyDescription.textContent = story.description[language];
  storyImage.src = story.image;
  storyImage.alt = story.alt[language];
  storyPanel.setAttribute("aria-labelledby", activeTab.id);
}

function selectStory(tab) {
  storyTabs.forEach((item) => {
    const selected = item === tab;
    item.classList.toggle("is-active", selected);
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  refreshStory();
  const section = document.querySelector(".story-section");
  if (section) {
    section.classList.remove("is-switching");
    void section.offsetWidth;
    section.classList.add("is-switching");
    window.clearTimeout(storySwitchTimer);
    storySwitchTimer = window.setTimeout(() => section.classList.remove("is-switching"), 560);
  }
}

function setTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  document.querySelector('meta[name="theme-color"]').content = isDark ? "#0e0e10" : "#eef2f6";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
  writePreference("konso-theme", isDark ? "dark" : "light");
  refreshThemeLabel();
}

function refreshThemeLabel() {
  const isDark = document.documentElement.dataset.theme === "dark";
  const language = ["am", "om"].includes(document.documentElement.lang) ? document.documentElement.lang : "en";
  const label = language === "am" ? (isDark ? "ብርሃን" : "ጨለማ") : language === "om" ? (isDark ? "Ifaa" : "Dukkana") : (isDark ? "Light" : "Dark");
  themeToggle.querySelector(".theme-label").textContent = label;
  themeToggle.setAttribute("aria-label", language === "am"
    ? (isDark ? "ወደ ብርሃን ገጽታ ይቀይሩ" : "ወደ ጨለማ ገጽታ ይቀይሩ")
    : language === "om" ? (isDark ? "Gara ifaatti jijjiiri" : "Gara dukkanaatti jijjiiri")
    : (isDark ? "Switch to light theme" : "Switch to dark theme"));
}

storyTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectStory(tab));
  tab.addEventListener("keydown", (event) => {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextTab = event.key === "Home"
      ? storyTabs[0]
      : event.key === "End"
        ? storyTabs[storyTabs.length - 1]
        : storyTabs[(index + direction + storyTabs.length) % storyTabs.length];
    nextTab.focus();
    selectStory(nextTab);
  });
});

document.querySelectorAll(".photo-filter").forEach((button) => {
  button.addEventListener("click", () => applyPhotoFilter(button.dataset.photoFilter, true));
});

document.querySelectorAll(".photo-open").forEach((button) => {
  button.addEventListener("click", () => showPhoto(button));
});

viewerPrev?.addEventListener("click", () => stepPhoto(-1));
viewerNext?.addEventListener("click", () => stepPhoto(1));
photoViewer.addEventListener("close", restorePhotoFocus);
viewerImage.addEventListener("animationend", () => viewerImage.classList.remove("is-swapping"));
document.addEventListener("animationend", (event) => {
  if (event.animationName === "gallery-in") event.target.classList.remove("is-entering");
});

photoViewer.addEventListener("click", (event) => {
  if (event.target === photoViewer) photoViewer.close();
});

document.addEventListener("keydown", (event) => {
  if (!photoViewer.open) return;
  if (event.key === "Escape") photoViewer.close();
  else if (event.key === "ArrowLeft") { event.preventDefault(); stepPhoto(-1); }
  else if (event.key === "ArrowRight") { event.preventDefault(); stepPhoto(1); }
});

document.querySelectorAll(".planner-option").forEach((button) => {
  button.addEventListener("click", () => {
    selectedVisitDays = Number(button.dataset.days);
    document.querySelectorAll(".planner-option").forEach((option) => {
      const active = option === button;
      option.classList.toggle("is-active", active);
      option.setAttribute("aria-pressed", String(active));
    });
    plannerStatus.textContent = "";
    renderItinerary();
  });
});

document.querySelector("#download-plan").addEventListener("click", downloadItinerary);

languageSelect.addEventListener("change", () => setLanguage(languageSelect.value));
themeToggle.addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));

function setMenuOpen(open, restoreFocus = false) {
  menuToggle.setAttribute("aria-expanded", String(open));
  refreshMenuLabel();
  siteNav.classList.toggle("is-open", open);
  document.body.classList.toggle("nav-open", open);
  if (!open && restoreFocus) menuToggle.focus();
}

menuToggle.addEventListener("click", () => setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true"));
siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") setMenuOpen(false, true);
});
document.addEventListener("click", (event) => {
  if (menuToggle.getAttribute("aria-expanded") !== "true") return;
  if (siteNav.contains(event.target) || menuToggle.contains(event.target)) return;
  setMenuOpen(false);
});
const menuQuery = window.matchMedia("(max-width: 1300px)");
menuQuery.addEventListener?.("change", () => { if (!menuQuery.matches) setMenuOpen(false); });

document.querySelectorAll(".photo-card img").forEach((image) => { image.dataset.englishAlt = image.alt; });
setTheme(readPreference("konso-theme", "light"));
setLanguage(readPreference("konso-language", "en"));
