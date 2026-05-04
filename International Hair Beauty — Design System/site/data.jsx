// Centralized data — services, stylists, reviews, gallery, offers, i18n
const T = {
  en: {
    home: "Home", services: "Services", booking: "Book", gallery: "Gallery",
    about: "About", reviews: "Reviews", contact: "Contact", account: "Account",
    bookAppt: "Book Appointment", viewServices: "View Services",
    heroEy: "Est. Muzaffarabad · Men, Grooms & Kids",
    heroL1: "Men's grooming,",
    heroL2: "barbering",
    heroL3: "& skin, by hand.",
    heroSub: "A premium men's grooming parlor for gentlemen, grooms and kids — haircuts, beards, facials and grooming, by appointment, near AJK Bank, Lower Plate.",
    yearsCare: "Years of care", happyClients: "Happy clients", bridalArtists: "Master barbers",
    featured: "Featured Services", forEveryone: "For men, grooms, and kids — every kind of cut.",
    weddingSeason: "Groom's Season Offers", limitedDates: "Wedding & shoot packages, limited dates.",
    viewAllOffers: "View All Offers",
    wordsClients: "Words from our clients",
    book: "Book", bookNow: "Book Now",
    addToCart: "Add to cart", inCart: "In cart", continue: "Continue", back: "Back",
    review: "Review", reservation: "Reservation confirmed",
    confirmWA: "Confirm via WhatsApp",
    searchPh: "Search services, stylists…",
    allCats: "All", ladies: "Men", gents: "Groom", package: "Package",
    chooseStylist: "Choose your artist", anyStylist: "Any available",
    pickDate: "Pick a date", pickTime: "Pick a time",
    yourCart: "Your appointment",
    members: "Member benefits", joinNow: "Join now",
  },
  ur: {
    home: "صفحہ اول", services: "خدمات", booking: "بکنگ", gallery: "گیلری",
    about: "ہمارے بارے میں", reviews: "تبصرے", contact: "رابطہ", account: "اکاؤنٹ",
    bookAppt: "ملاقات بک کریں", viewServices: "خدمات دیکھیں",
    heroEy: "مظفرآباد · حضرات، دولہا اور بچے",
    heroL1: "مردانہ گرومنگ،",
    heroL2: "بال کٹنگ",
    heroL3: "اور اسکن کی دیکھ بھال۔",
    heroSub: "حضرات، دولہا اور بچوں کے لیے ایک پریمیم گرومنگ پارلر — ہیئر کٹنگ، داڑھی، فیشل اور گرومنگ، ملاقات کے ذریعے، اے جے کے بینک کے قریب، لوئر پلیٹ۔",
    yearsCare: "سال خدمت", happyClients: "خوش گاہک", bridalArtists: "ماہر باربر",
    featured: "نمایاں خدمات", forEveryone: "حضرات، دولہا اور بچوں کے لیے — ہر طرح کا کٹ۔",
    weddingSeason: "دولہا کے سیزن کی پیشکش", limitedDates: "شادی اور شوٹ پیکجز، محدود تاریخیں۔",
    viewAllOffers: "تمام پیشکشیں دیکھیں",
    wordsClients: "ہمارے گاہکوں کے الفاظ",
    book: "بک کریں", bookNow: "ابھی بک کریں",
    addToCart: "کارٹ میں شامل کریں", inCart: "کارٹ میں", continue: "جاری رکھیں", back: "واپس",
    review: "جائزہ", reservation: "ریزرویشن کی تصدیق",
    confirmWA: "واٹس ایپ سے تصدیق کریں",
    searchPh: "خدمات تلاش کریں…",
    allCats: "تمام", ladies: "مرد", gents: "دولہا", package: "پیکج",
    chooseStylist: "اپنا آرٹسٹ منتخب کریں", anyStylist: "کوئی بھی دستیاب",
    pickDate: "تاریخ منتخب کریں", pickTime: "وقت منتخب کریں",
    yourCart: "آپ کی ملاقات",
    members: "ممبر کے فوائد",
    joinNow: "ابھی شامل ہوں",
  }
};

// Unsplash photo IDs — warm, salon/beauty/spa themed, women + men. Curated.
const IMG = (id, w=1200, q=80) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=${q}`;

const PHOTOS = {
  hero: IMG("photo-1521590832167-7bcbfaa6381f", 1600),         // barbershop interior, warm
  heroPortrait: IMG("photo-1622286342621-4bd786c2447c", 900), // groom portrait warm
  bridal: IMG("photo-1503951914875-452162b0f3f1", 900),     // groom (was bride)
  bridalAlt: IMG("photo-1622286342621-4bd786c2447c", 900),  // groom alt (was bridal hands)
  haircut: IMG("photo-1599351431202-1e0f0137899a", 900),    // men's haircut
  haircutAlt: IMG("photo-1605497788044-5a32c7078486", 900), // haircut close
  color: IMG("photo-1562322140-8baeececf3df", 900),         // hair color
  facial: IMG("photo-1599351431202-1e0f0137899a", 900),     // men's facial / spa
  facialAlt: IMG("photo-1532710093739-9470acff878f", 900),  // grooming product
  gents: IMG("photo-1503951914875-452162b0f3f1", 900),      // gents barber
  gentsBeard: IMG("photo-1622286342621-4bd786c2447c", 900), // beard
  nails: IMG("photo-1622286342621-4bd786c2447c", 900),      // beard close (replaces nails)
  keratin: IMG("photo-1595475884562-073c30d45670", 900),    // glossy hair
  massage: IMG("photo-1544161515-4ab6ce6db874", 900),       // massage
  henna: IMG("photo-1599351431202-1e0f0137899a", 900),      // grooming detail (replaces henna)
  // Stylists — male portraits
  stylist1: IMG("photo-1500648767791-00dcc994a43e", 600),
  stylist2: IMG("photo-1492562080023-ab3db95bfbce", 600),
  stylist3: IMG("photo-1607746882042-944635dfe10e", 600),
  stylist4: IMG("photo-1531123897727-8f129e1688ce", 600),
  stylist5: IMG("photo-1506794778202-cad84cf45f1d", 600),
  stylist6: IMG("photo-1542178243-bc20204b769f", 600),
  // Reviewers — male portraits
  rev1: IMG("photo-1500648767791-00dcc994a43e", 200),
  rev2: IMG("photo-1492562080023-ab3db95bfbce", 200),
  rev3: IMG("photo-1544005313-94ddf0286df2", 200),
  rev4: IMG("photo-1507003211169-0a1dd7228f2d", 200),
  rev5: IMG("photo-1534528741775-53994a69daeb", 200),
  rev6: IMG("photo-1531123897727-8f129e1688ce", 200),
  rev7: IMG("photo-1506794778202-cad84cf45f1d", 200),
  rev8: IMG("photo-1517841905240-472988babdf9", 200),
  // Salon
  interior1: IMG("photo-1521590832167-7bcbfaa6381f", 1200),
  interior2: IMG("photo-1600948836101-f9ffda59d250", 1200),
  interior3: IMG("photo-1599351431202-1e0f0137899a", 1200),
  // Gallery before/after pairs (male)
  beforeBride: IMG("photo-1492562080023-ab3db95bfbce", 800),
  afterBride: IMG("photo-1503951914875-452162b0f3f1", 800),
  beforeColor: IMG("photo-1622286342621-4bd786c2447c", 800),
  afterColor: IMG("photo-1531123897727-8f129e1688ce", 800),
  beforeGents: IMG("photo-1492562080023-ab3db95bfbce", 800),
  afterGents: IMG("photo-1503951914875-452162b0f3f1", 800),
};

const SERVICES = [
  // ── Men's Hair ──
  { id:"gents-cut", tag:"Men", cat:"Hair", t:"Men's Haircut", short:"Classic, fade, scissor, or crew-cut.", desc:"Precision haircut with consultation, wash, scalp massage and finishing style. The room you'll come back to.", price:800, dur:30, img:PHOTOS.gents, popular:true, rating:4.8, reviews:412 },
  { id:"gents-cut-premium", tag:"Men", cat:"Hair", t:"Premium Men's Cut", short:"Senior barber, hot-towel finish.", desc:"Senior-barber cut with deep consultation, double wash, hot-towel finish, neck-line shave and style.", price:1500, dur:50, img:PHOTOS.gents, rating:4.9, reviews:156 },
  { id:"kid-cut", tag:"Kids", cat:"Hair", t:"Kids' Haircut", short:"For boys aged 3–12.", desc:"Kid-friendly cut with patient barber, fun chair, and a small treat after. Wash optional.", price:500, dur:25, img:PHOTOS.gents, rating:4.7, reviews:89 },
  { id:"head-shave", tag:"Men", cat:"Hair", t:"Head Shave", short:"Smooth, clean, hot-towel finish.", desc:"Full head razor shave with pre-oil, hot-towel, and post-shave balm.", price:700, dur:30, img:PHOTOS.gents, rating:4.7, reviews:64 },
  // ── Beard ──
  { id:"beard", tag:"Men", cat:"Beard", t:"Beard Styling", short:"Trim, shape, hot-towel, beard oil.", desc:"Beard line-up and shape, hot-towel treatment, and a finishing oil massage.", price:600, dur:30, img:PHOTOS.gentsBeard, popular:true, rating:4.8, reviews:298 },
  { id:"beard-shave", tag:"Men", cat:"Beard", t:"Royal Shave", short:"Straight-razor, hot-towel, balm.", desc:"Traditional cut-throat razor shave with two hot-towels and finishing balm. The classic.", price:900, dur:35, img:PHOTOS.gentsBeard, rating:4.9, reviews:142 },
  { id:"beard-color", tag:"Men", cat:"Beard", t:"Beard Color", short:"Cover greys, natural finish.", desc:"Ammonia-free beard tint with natural-tone match. Includes pre-treatment and aftercare.", price:1200, dur:40, img:PHOTOS.gentsBeard, rating:4.6, reviews:78 },
  // ── Combo / Packages ──
  { id:"cut-beard", tag:"Combo", cat:"Hair", t:"Haircut + Beard", short:"The classic combo.", desc:"Men's haircut and beard styling together. The everyday reset.", price:1300, dur:50, img:PHOTOS.gents, popular:true, rating:4.8, reviews:267 },
  { id:"gents-package", tag:"Package", cat:"Hair", t:"Grooming Package", short:"Cut + beard + facial + massage.", desc:"The full reset. Haircut, beard styling, deep-clean men's facial, and a 15-min head massage.", price:3500, dur:90, img:PHOTOS.massage, popular:true, rating:4.9, reviews:184 },
  { id:"groom-package", tag:"Groom", cat:"Grooming", t:"Groom's Wedding Package", short:"Pre-wedding to ceremony, fully groomed.", desc:"Three-session grooming for the groom: pre-wedding facial + skin prep, ceremony-day cut + beard, and on-call touch-up.", price:12000, dur:240, img:PHOTOS.gents, popular:true, rating:4.9, reviews:62 },
  { id:"groom-shoot", tag:"Groom", cat:"Grooming", t:"Groom's Shoot Look", short:"Camera-ready styling for shoots & valima.", desc:"Polished hair, beard line-up, light skin work and styling for photo-shoot or event day.", price:4500, dur:75, img:PHOTOS.gents, rating:4.8, reviews:48 },
  // ── Color & Treatment ──
  { id:"hair-color", tag:"Men", cat:"Color", t:"Men's Hair Color", short:"Cover greys or full tone change.", desc:"Premium ammonia-free dye with bond-protection. Includes consultation and post-color treatment.", price:2500, dur:90, img:PHOTOS.color, rating:4.7, reviews:124 },
  { id:"keratin", tag:"Men", cat:"Treatment", t:"Keratin Treatment", short:"Frizz-free, glossy hair for up to 4 months.", desc:"Smoothing keratin therapy. Reduces frizz, adds shine and softness.", price:8000, dur:120, img:PHOTOS.keratin, rating:4.8, reviews:54 },
  // ── Skin / Facial ──
  { id:"facial", tag:"Men", cat:"Skin", t:"Men's Facial", short:"Deep-cleanse, exfoliation, brightening.", desc:"Targeted men's facial — deep-cleanse, blackhead extraction, exfoliation, and brightening mask. Includes shoulder massage.", price:2500, dur:60, img:PHOTOS.facial, popular:true, rating:4.8, reviews:178 },
  { id:"facial-premium", tag:"Men", cat:"Skin", t:"Premium Glow Facial", short:"Vitamin-C, mask, neck & shoulder massage.", desc:"90-min sensory facial with Vitamin-C, hand-blended mask, neck and shoulder release.", price:4000, dur:90, img:PHOTOS.facial, rating:4.9, reviews:96 },
  // ── Massage / Wellness ──
  { id:"head-massage", tag:"Men", cat:"Treatment", t:"Head & Neck Massage", short:"Warm-oil scalp + neck release.", desc:"Warm-oil scalp and neck massage. 30 minutes of pure quiet.", price:1200, dur:30, img:PHOTOS.massage, rating:4.8, reviews:113 },
  { id:"body-massage", tag:"Men", cat:"Treatment", t:"Full Body Massage", short:"60 min, deep-tissue or relaxing.", desc:"Choose deep-tissue or relaxing oil massage. Hot-towel, fresh linens, quiet room.", price:3500, dur:60, img:PHOTOS.massage, rating:4.8, reviews:87 },
  // ── Hands / Feet ──
  { id:"manicure", tag:"Men", cat:"Nails", t:"Men's Manicure", short:"Soak, buff, trim, hot-towel.", desc:"Hand treatment with soak, exfoliation, cuticle care, trim and hot-towel finish.", price:1200, dur:45, img:PHOTOS.nails, rating:4.7, reviews:62 },
  { id:"pedicure", tag:"Men", cat:"Nails", t:"Men's Pedicure", short:"Foot soak, scrub, massage.", desc:"Foot soak, callus work, exfoliation and warm massage. Walks-of-the-week reset.", price:1500, dur:50, img:PHOTOS.nails, rating:4.7, reviews:78 },
];

const STYLISTS = [
  { id:"zeeshan", name:"Zeeshan Ali", role:"Master Barber", years:14, img:PHOTOS.stylist4, specialties:["Men's Haircut","Beard Styling","Royal Shave"], bio:"Zeeshan is the salon's barber's barber. Faded, scissor, classic — he reads a face in the first sixty seconds. Trained in Karachi, polished in Dubai.", rating:4.9, reviews:512 },
  { id:"adnan", name:"Adnan Khan", role:"Senior Stylist", years:9, img:PHOTOS.stylist1, specialties:["Premium Cut","Beard Color","Kids' Cuts"], bio:"Adnan trained under Zeeshan for three years before going senior. Quick, clean, and great with first-time clients and kids.", rating:4.8, reviews:289 },
  { id:"saad", name:"Saad Mehmood", role:"Skin & Grooming", years:8, img:PHOTOS.stylist3, specialties:["Men's Facial","Glow Treatment","Head Massage"], bio:"Saad's facials are slow, sensory, and finished with a long shoulder massage. The most relaxed thirty minutes you'll have all week.", rating:4.8, reviews:198 },
  { id:"bilal", name:"Bilal Ahmad", role:"Color Specialist", years:7, img:PHOTOS.stylist2, specialties:["Hair Color","Beard Color","Keratin"], bio:"Bilal handles color and chemical work — natural-tone greys, ammonia-free coverage, and keratin smoothing.", rating:4.7, reviews:142 },
  { id:"hamza", name:"Hamza Raza", role:"Groom Specialist", years:10, img:PHOTOS.stylist5, specialties:["Groom's Package","Shoot Look","Skin Prep"], bio:"Hamza handles every groom passing through. Pre-wedding skin prep, ceremony-day cut, on-call touch-ups — the whole arc.", rating:4.9, reviews:167 },
  { id:"junior", name:"Junaid Riaz", role:"Junior Stylist", years:3, img:PHOTOS.stylist6, specialties:["Men's Haircut","Head Massage","Kids' Cuts"], bio:"Quick, friendly, and patient with kids. Perfect for a no-fuss midweek refresh.", rating:4.7, reviews:124 },
];

const OFFERS = [
  { t:"Groom's Wedding Package", old:18000, neu:12000, pct:33, d:"Pre-wedding to ceremony, fully groomed", until:"Until June 30" },
  { t:"Grooming Combo", old:4500, neu:2999, pct:33, d:"Cut + beard + facial + massage", until:"Until May 15" },
  { t:"Cut + Beard", old:1700, neu:1200, pct:30, d:"The everyday classic, weekdays", until:"Weekdays only" },
  { t:"Eid Refresh", old:5500, neu:3999, pct:27, d:"Cut, beard color, facial, head massage", until:"Until Eid week" },
];

const REVIEWS = [
  { name:"Hassan K.", img:PHOTOS.rev3, service:"Grooming Package", date:"April 2026", rating:5, text:"Zeeshan is the only barber I trust now. Sharp cut, calm room, gone in 90 minutes.", stylist:"Zeeshan Ali" },
  { name:"Imran T.", img:PHOTOS.rev6, service:"Men's Haircut", date:"April 2026", rating:5, text:"Walked in tired, walked out new. Adnan listens before he cuts — rare.", stylist:"Adnan Khan" },
  { name:"Bilal H.", img:PHOTOS.rev8, service:"Beard Styling", date:"March 2026", rating:5, text:"Best beard line-up in Muzaffarabad, full stop.", stylist:"Zeeshan Ali" },
  { name:"Ali R.", img:PHOTOS.rev1, service:"Groom's Package", date:"March 2026", rating:5, text:"Hamza handled my three-day wedding grooming with calm and care. Photos came out perfect.", stylist:"Hamza Raza" },
  { name:"Faisal M.", img:PHOTOS.rev2, service:"Royal Shave", date:"March 2026", rating:5, text:"Old-school straight-razor shave with two hot towels. Felt like 1965 in the best way.", stylist:"Zeeshan Ali" },
  { name:"Usman Q.", img:PHOTOS.rev4, service:"Premium Cut", date:"February 2026", rating:5, text:"Best haircut I've had in five years. Adnan reads a head shape instantly.", stylist:"Adnan Khan" },
  { name:"Tariq S.", img:PHOTOS.rev5, service:"Men's Facial", date:"February 2026", rating:4, text:"Saad's facial was a complete reset. Skin felt new for two weeks.", stylist:"Saad Mehmood" },
  { name:"Hamid N.", img:PHOTOS.rev7, service:"Head Massage", date:"January 2026", rating:5, text:"Thirty minutes of pure quiet. I almost fell asleep in the chair.", stylist:"Junaid Riaz" },
];

const GALLERY = [
  { id:"g1", t:"Groom's Walima Look", cat:"Groom", img:PHOTOS.gents,     artist:"Hamza Raza" },
  { id:"g2", t:"Skin Prep Glow",      cat:"Skin",  img:PHOTOS.facialAlt, artist:"Saad Mehmood" },
  { id:"g3", t:"Natural-Tone Color",  cat:"Color", img:PHOTOS.color,     artist:"Bilal Ahmad" },
  { id:"g4", t:"Royal Shave",         cat:"Beard", img:PHOTOS.gentsBeard,artist:"Zeeshan Ali" },
  { id:"g5", t:"Classic Gents Cut",   cat:"Hair",  img:PHOTOS.gents,     artist:"Zeeshan Ali" },
  { id:"g6", t:"Beard Line-up",       cat:"Beard", img:PHOTOS.gentsBeard,artist:"Zeeshan Ali" },
  { id:"g7", t:"Kids' First Cut",     cat:"Kids",  img:PHOTOS.gents,     artist:"Junaid Riaz" },
  { id:"g8", t:"Glossy Keratin",      cat:"Hair",  img:PHOTOS.keratin,   artist:"Bilal Ahmad" },
  { id:"g9", t:"Hot-Towel Finish",    cat:"Beard", img:PHOTOS.massage,   artist:"Adnan Khan" },
];

const BEFORE_AFTER = [
  { t:"Groom's Transformation", before:PHOTOS.beforeGents, after:PHOTOS.afterGents, artist:"Hamza Raza" },
  { t:"Color Refresh",          before:PHOTOS.beforeColor, after:PHOTOS.afterColor, artist:"Bilal Ahmad" },
  { t:"Classic Cut Reset",      before:PHOTOS.beforeGents, after:PHOTOS.afterGents, artist:"Zeeshan Ali" },
];

const MEMBERSHIP = [
  { tier:"Cream",  fee:"Free",     ringIcon:"sparkles", color:"var(--ihb-cream)",     text:"var(--ihb-charcoal)", perks:["1 birthday treat","Member-only offers","Newsletter access"] },
  { tier:"Gold",   fee:"PKR 5,000/yr", ringIcon:"award", color:"var(--ihb-gold)",      text:"var(--ihb-black)",    perks:["10% off all services","Priority booking","2 free facials/yr","Birthday voucher PKR 1,500"] },
  { tier:"Onyx",   fee:"PKR 15,000/yr", ringIcon:"crown", color:"var(--ihb-black)",     text:"var(--ihb-gold)",     perks:["20% off all services","Private suite access","6 free facials/yr","On-call stylist","Bridal trial included"] },
];

const fmt = n => "PKR " + n.toLocaleString("en-PK");
const minToHr = m => m >= 60 ? `${Math.floor(m/60)}h ${m%60?`${m%60}m`:""}`.trim() : `${m} min`;

Object.assign(window, { T, IMG, PHOTOS, SERVICES, STYLISTS, OFFERS, REVIEWS, GALLERY, BEFORE_AFTER, MEMBERSHIP, fmt, minToHr });
