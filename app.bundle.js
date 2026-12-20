(function () {
/**
 * Sanctuary Purple Wedding Invitation â€” Data & Copy
 * Faithful sample content matching the template demo.
 */

const WEDDING_DATA = {
  groomShort: "Ankit",
  brideShort: "Ananya",
  groomFull: "Ankit Sharma",
  brideFull: "Ananya Singh",
  dateDisplay: "November 11, 2027",
  dayNumber: 11,
  monthName: "NOVEMBER",
  monthTitle: "November 2027",
  year: 2027,
  monthIndex: 10, // 0-indexed (10 = November)
  weekday: "THURSDAY",
  ceremonyTime: "18:30",
  welcomeTime: "19:00",
  receptionTime: "20:00",
  targetISO: "2027-11-11T18:30:00+05:30",
  venueName: "Trident Udaipur",
  venueCity: "Udaipur",
  venueQuery: "Trident Udaipur, Udaipur, Rajasthan",
  gmapsEmbedUrl:
    "https://maps.google.com/maps?q=Trident%20Udaipur%2C%20Udaipur&t=&z=14&ie=UTF8&iwloc=&output=embed",
  gmapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Trident%20Udaipur%2C%20Udaipur",
  gcalUrl:
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Ankit+Sharma+%26+Ananya+Singh%27s+Wedding&dates=20271111T130000Z/20271111T150000Z&details=Wedding+Ceremony+and+Reception+at+Trident+Udaipur&location=Trident+Udaipur%2C+Udaipur",
  groomParents: {
    honorific: "Mr. & Mrs.",
    father: "Dinesh Sharma",
    mother: "Savita Sharma",
    address: "Village Badi, Badgaon Tehsil, Udaipur District, Rajasthan",
  },
  brideParents: {
    honorific: "Mr. & Mrs.",
    father: "Sunil Singh",
    mother: "Sunita Singh",
    address: "48 Lake Palace Road, Ambamata, Udaipur, Rajasthan",
  },
  dressCode: {
    subtitle: "Party Attire",
    swatches: [
      { hex: "#651212", name: "Deep Burgundy", border: false },
      { hex: "#8d3a3a", name: "Terracotta Rosewood", border: false },
      { hex: "#ffb2b2", name: "Blush Pink", border: true },
    ],
  },
  schedule: [
    { time: "18:30", label: "Baraat Welcome", motif: null },
    { time: "19:00", label: "Arrival of Guests", motif: null },
    { time: "19:30", label: "Varmala", motif: "candle" },
    { time: "20:00", label: "Dinner", motif: "ink" },
    { time: "21:30", label: "Music and Dance", motif: "picture" },
    { time: "22:30", label: "Pheras", motif: null },
    { time: "00:00", label: "Vidaai", motif: null },
  ],
  giftBoxMessage:
    "Blessings only. Your presence is the best gift we could ask for.",
  closingMessage:
    "Your presence would be the greatest gift we could receive!",
};

/**
 * 16 curated romantic editorial wedding photographs for the 3D coverflow gallery.
 * Each has a distinct title/caption and graceful fallback monogram gradient.
 */
const GALLERY_PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    alt: "Ankit & Ananya â€” Golden Hour Portrait",
    tone: "#4d3455",
  },
  {
    src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=80",
    alt: "Walking Together in Celebration",
    tone: "#5d3f68",
  },
  {
    src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
    alt: "Forever Begins Today",
    tone: "#6c4b75",
  },
  {
    src: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=900&q=80",
    alt: "Royal Traditions & Joy",
    tone: "#4a3152",
  },
  {
    src: "https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=900&q=80",
    alt: "Rings & Promises",
    tone: "#745269",
  },
  {
    src: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?auto=format&fit=crop&w=900&q=80",
    alt: "Evening Light at the Sanctuary",
    tone: "#52375a",
  },
  {
    src: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=80",
    alt: "Quiet Moment Together",
    tone: "#65446b",
  },
  {
    src: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80",
    alt: "Floral Arch & Vows",
    tone: "#4d3455",
  },
  {
    src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
    alt: "Table Setting & Candlelight",
    tone: "#5e4363",
  },
  {
    src: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=900&q=80",
    alt: "Holding Hands into Forever",
    tone: "#7a5870",
  },
  {
    src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=900&q=80",
    alt: "Soft Laughter & Sunlight",
    tone: "#4d3455",
  },
  {
    src: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=900&q=80",
    alt: "The Bouquet of Lavender & Rose",
    tone: "#694c6f",
  },
  {
    src: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=900&q=80",
    alt: "Two Hearts, One Promise",
    tone: "#553a5d",
  },
  {
    src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=900&q=80",
    alt: "Dancing Under the Stars",
    tone: "#442c4c",
  },
  {
    src: "https://images.unsplash.com/photo-1525772764200-be829a350797?auto=format&fit=crop&w=900&q=80",
    alt: "A Walk by the Lake",
    tone: "#63466c",
  },
  {
    src: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=900&q=80",
    alt: "Celebration in Udaipur",
    tone: "#4d3455",
  },
];

const INITIAL_WISHES = [
  {
    id: "w-1",
    name: "Ravi and Anjali",
    timestamp: "11/7/2027, 2:30:00 PM",
    message:
      "You two survived months of planning, a thousand relatives and a six-hour photo shoot. After this, marriage will feel like a holiday. Many congratulations!",
  },
  {
    id: "w-2",
    name: "Swati Mehta",
    timestamp: "11/6/2027, 3:30:00 PM",
    message:
      "May God bless you both with good health and a long life together.",
  },
  {
    id: "w-3",
    name: "Rahul",
    timestamp: "11/5/2027, 4:30:00 PM",
    message:
      "I came for you, I stayed for the biryani, and I left with a full heart. Thank you for the best shaadi of the season. Happy married life!",
  },
  {
    id: "w-4",
    name: "Hostel Friends",
    timestamp: "11/4/2027, 5:30:00 PM",
    message: "Lots of good wishes as you begin your new life.",
  },
  {
    id: "w-5",
    name: "Didi and Jiju",
    timestamp: "11/3/2027, 6:30:00 PM",
    message:
      "Missing your shaadi is breaking my heart, but I will be dancing for you from here. Send me every picture! Happy married life.",
  },
  {
    id: "w-6",
    name: "Tripathi Family",
    timestamp: "11/2/2027, 7:30:00 PM",
    message: "May your life be full of love, happiness and prosperity.",
  },
  {
    id: "w-7",
    name: "All the Cousins",
    timestamp: "11/1/2027, 8:30:00 PM",
    message: "So proud of you today. Happy married life, Bhaiya and Bhabhi!",
  },
  {
    id: "w-8",
    name: "Saxena Family",
    timestamp: "10/31/2027, 9:30:00 PM",
    message: "Take care of each other always. Congratulations!",
  },
  {
    id: "w-9",
    name: "Riya",
    timestamp: "10/30/2027, 10:30:00 PM",
    message:
      "Didi, you look so happy, and that is all I ever wanted. Congratulations, Jiju, you are a lucky man!",
  },
];

const WISH_RELATIONSHIPS = [
  { value: "friend", label: "A friend" },
  { value: "sibling", label: "A brother or sister" },
  { value: "colleague", label: "A colleague" },
  { value: "aunt_uncle", label: "An aunt or uncle" },
  { value: "parent", label: "A parent" },
  { value: "manager", label: "Their manager" },
  { value: "team", label: "On their team" },
  { value: "client", label: "A client or partner" },
  { value: "grandparent", label: "A grandparent" },
];

const WISH_CATEGORIES = [
  { id: "all", label: "All", primary: true },
  { id: "classic", label: "Classic lines", primary: true },
  { id: "religious", label: "Religious", primary: true },
  { id: "short", label: "Short", primary: true },
  { id: "heartfelt", label: "Heartfelt", primary: false },
  { id: "cant_attend", label: "Can't attend", primary: false },
  { id: "funny", label: "Funny", primary: false },
  { id: "rhymes", label: "Rhymes", primary: false },
];

const SUGGESTED_WISHES = [
  {
    cat: "classic",
    rel: ["friend", "colleague", "client"],
    text: "Wishing you both a lifetime of love, laughter, and endless happiness together. Congratulations!",
  },
  {
    cat: "classic",
    rel: ["parent", "grandparent", "aunt_uncle"],
    text: "May your marriage be filled with warmth, understanding, and countless cherished memories across every season.",
  },
  {
    cat: "religious",
    rel: ["parent", "grandparent", "aunt_uncle", "friend"],
    text: "May God bless your union with grace, harmony, good health, and a lifetime of shared joy.",
  },
  {
    cat: "religious",
    rel: ["sibling", "aunt_uncle", "parent"],
    text: "Praying that your home is always illuminated by love, faith, peace, and boundless blessings.",
  },
  {
    cat: "short",
    rel: ["friend", "colleague", "team", "client"],
    text: "Cheers to forever! Wishing you two the happiest married life ahead.",
  },
  {
    cat: "short",
    rel: ["sibling", "friend"],
    text: "Two wonderful souls, one beautiful journey. So happy for you both!",
  },
  {
    cat: "short",
    rel: ["manager", "colleague", "team"],
    text: "Warmest congratulations on your wedding day! Wishing you every happiness.",
  },
  {
    cat: "heartfelt",
    rel: ["sibling", "parent", "friend"],
    text: "Watching your love grow has been one of life's greatest joys. May every tomorrow be even brighter than today.",
  },
  {
    cat: "heartfelt",
    rel: ["friend", "aunt_uncle", "grandparent"],
    text: "You bring out the very best in each other. May your home always echo with kindness, patience, and laughter.",
  },
  {
    cat: "cant_attend",
    rel: ["friend", "colleague", "sibling"],
    text: "Though I cannot be there in person to celebrate in Udaipur, my warmest wishes and love are with you both today!",
  },
  {
    cat: "cant_attend",
    rel: ["aunt_uncle", "client", "manager"],
    text: "Sending heartfelt regrets and abundant blessings from afar. Cannot wait to see every photo of your special day!",
  },
  {
    cat: "funny",
    rel: ["friend", "sibling", "colleague"],
    text: "Marriage is deciding what to eat for dinner for the rest of your lives. Wishing you great taste and endless patience!",
  },
  {
    cat: "funny",
    rel: ["friend", "team"],
    text: "Here's to love, laughter, and finally deleting all the wedding planning spreadsheets. Congratulations!",
  },
  {
    cat: "rhymes",
    rel: ["friend", "sibling", "aunt_uncle"],
    text: "Hand in hand and heart to heart, a brand new chapter now will start. Wishing you love that never fades, in sunshine and in gentle shades.",
  },
  {
    cat: "rhymes",
    rel: ["colleague", "client", "manager", "team"],
    text: "With golden vows and skies so bright, two joyful paths unite tonight. May every year bring sweet delight!",
  },
  {
    cat: "classic",
    rel: ["manager", "team", "client"],
    text: "Congratulations on this wonderful milestone. Wishing you and your partner a prosperous and joyful life together.",
  },
  {
    cat: "religious",
    rel: ["friend", "sibling", "colleague"],
    text: "May the divine always guide your steps together and fill your new home with peace, abundance, and enduring love.",
  },
  {
    cat: "heartfelt",
    rel: ["parent", "grandparent"],
    text: "Our hearts overflow with pride and gratitude seeing the two of you begin this sacred chapter side by side.",
  },
  {
    cat: "short",
    rel: ["aunt_uncle", "grandparent", "parent"],
    text: "Blessings and endless love on your wedding day and always.",
  },
  {
    cat: "funny",
    rel: ["sibling", "friend"],
    text: "Ananya, no take-backs now! Ankit, remember the golden rule: smile, agree, and order dessert.",
  },
];

const MINI_GIFT_COLORS = [
  { wrap: "#a42f34", ribbon: "#d4af37", label: "Red" },
  { wrap: "#7d2328", ribbon: "#e8c87d", label: "Burgundy" },
  { wrap: "#f3eef2", ribbon: "#9b705b", label: "Ivory" },
  { wrap: "#e6b84c", ribbon: "#7a5330", label: "Gold" },
  { wrap: "#3d6b56", ribbon: "#d4af37", label: "Emerald" },
  { wrap: "#6e2432", ribbon: "#be9c2d", label: "Crimson" },
  { wrap: "#5e7d5a", ribbon: "#e3d6c8", label: "Sage" },
];

/**
 * Bespoke fine-art inline SVG decorative motifs for Sanctuary Purple.
 * Crisp at every DPR and resolution, zero broken external links.
 */

const SVG_ASSETS = {
  /** Small white heart inside cover wax seal */
  heartWhite: `
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
    </svg>`,

  /** Gold floral flourish divider */
  goldFlourish: `
    <svg viewBox="0 0 240 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M8 12H96M144 12H232" stroke="url(#gf-grad)" stroke-width="1" stroke-linecap="round"/>
      <path d="M104 12C110 7 115 7 120 12C125 7 130 7 136 12C130 17 125 17 120 12C115 17 110 17 104 12Z" stroke="#be9c2d" stroke-width="1.1" fill="#be9c2d" fill-opacity="0.22"/>
      <circle cx="120" cy="12" r="2.2" fill="#be9c2d"/>
      <circle cx="96" cy="12" r="1.4" fill="#be9c2d"/>
      <circle cx="144" cy="12" r="1.4" fill="#be9c2d"/>
      <defs>
        <linearGradient id="gf-grad" x1="8" y1="12" x2="232" y2="12" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#be9c2d" stop-opacity="0"/>
          <stop offset="35%" stop-color="#be9c2d" stop-opacity="0.9"/>
          <stop offset="65%" stop-color="#be9c2d" stop-opacity="0.9"/>
          <stop offset="100%" stop-color="#be9c2d" stop-opacity="0"/>
        </linearGradient>
      </defs>
    </svg>`,

  /** Subtle botanical gold leaf flourish below names */
  goldFlourishBottom: `
    <svg viewBox="0 0 220 26" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 11C52 11 76 11 102 11M118 11C144 11 168 11 204 11" stroke="#be9c2d" stroke-opacity="0.7" stroke-width="0.95" stroke-linecap="round"/>
      <path d="M110 4L114.5 11L110 18L105.5 11L110 4Z" fill="#be9c2d" fill-opacity="0.78"/>
      <path d="M98 11C101 16 105 20 110 22C115 20 119 16 122 11" stroke="#be9c2d" stroke-opacity="0.55" stroke-width="0.9" fill="none"/>
      <circle cx="16" cy="11" r="1.3" fill="#be9c2d" fill-opacity="0.55"/>
      <circle cx="204" cy="11" r="1.3" fill="#be9c2d" fill-opacity="0.55"/>
    </svg>`,

  /** Arch gold botanical frame around Save the Date hero */
  archFrame: `
    <svg viewBox="0 0 360 440" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M22 420V176C22 88.7 92.7 18 180 18C267.3 18 338 88.7 338 176V420H22Z" stroke="#be9c2d" stroke-width="1.6" stroke-opacity="0.82" fill="rgba(253,251,253,0.42)"/>
      <path d="M32 410V178C32 96.3 98.3 30 180 30C261.7 30 328 96.3 328 178V410H32Z" stroke="#be9c2d" stroke-width="0.85" stroke-opacity="0.45"/>
      <path d="M180 10L183 18L180 26L177 18L180 10Z" fill="#be9c2d" fill-opacity="0.75"/>
      <circle cx="32" cy="410" r="2.6" fill="#be9c2d" fill-opacity="0.65"/>
      <circle cx="328" cy="410" r="2.6" fill="#be9c2d" fill-opacity="0.65"/>
    </svg>`,

  /** Gold cross with delicate lavender wreath emblem */
  crossEmblem: `
    <svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="44" cy="44" r="28" stroke="#be9c2d" stroke-width="1" stroke-dasharray="2 3" stroke-opacity="0.6"/>
      <path d="M22 58C16 46 18 30 28 21" stroke="#8c6fa1" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
      <path d="M66 58C72 46 70 30 60 21" stroke="#8c6fa1" stroke-width="1.4" stroke-linecap="round" opacity="0.65"/>
      <circle cx="20" cy="43" r="3" fill="#a88bbd" opacity="0.6"/>
      <circle cx="23" cy="31" r="2.6" fill="#c7b0d6" opacity="0.75"/>
      <circle cx="25" cy="54" r="2.4" fill="#9274a8" opacity="0.55"/>
      <circle cx="68" cy="43" r="3" fill="#a88bbd" opacity="0.6"/>
      <circle cx="65" cy="31" r="2.6" fill="#c7b0d6" opacity="0.75"/>
      <circle cx="63" cy="54" r="2.4" fill="#9274a8" opacity="0.55"/>
      <path d="M44 16V70M29 34H59" stroke="#be9c2d" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M44 16V70M29 34H59" stroke="#f0d98c" stroke-width="0.9" stroke-linecap="round"/>
    </svg>`,

  /** Watercolor candle motif beside Varmala */
  candle: `
    <svg viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="32" cy="14" rx="5" ry="9" fill="#e6b655" opacity="0.35"/>
      <path d="M32 6C35 12 36 16 32 20C28 16 29 12 32 6Z" fill="#d99a26"/>
      <path d="M32 10C33.5 13.5 34 15.5 32 18C30 15.5 30.5 13.5 32 10Z" fill="#fff2c2"/>
      <line x1="32" y1="20" x2="32" y2="25" stroke="#4d3455" stroke-width="1.4"/>
      <rect x="23" y="25" width="18" height="38" rx="3" fill="#f3ebf4" stroke="#9b705b" stroke-width="0.8"/>
      <path d="M23 30C26 33 28 29 31 32C34 34 37 29 41 31" stroke="#d9c6db" stroke-width="2.2" stroke-linecap="round"/>
      <ellipse cx="32" cy="64" rx="16" ry="4" fill="#be9c2d" fill-opacity="0.32" stroke="#be9c2d" stroke-width="0.9"/>
    </svg>`,

  /** Watercolor feather quill & inkwell beside Dinner */
  inkwell: `
    <svg viewBox="0 0 68 72" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M28 48C38 30 50 16 60 10C56 26 44 38 31 50Z" fill="#9b7ca8" opacity="0.5"/>
      <path d="M24 52C36 32 49 18 60 10" stroke="#4d3455" stroke-width="1.4" stroke-linecap="round"/>
      <rect x="16" y="42" width="18" height="18" rx="4" fill="#6f4f79" opacity="0.8" stroke="#4d3455" stroke-width="0.9"/>
      <rect x="20" y="38" width="10" height="5" rx="1.5" fill="#be9c2d" opacity="0.85"/>
      <ellipse cx="25" cy="62" rx="14" ry="3.2" fill="#4d3455" opacity="0.14"/>
    </svg>`,

  /** Watercolor photo frames & ribbon beside Music & Dance */
  pictureFrames: `
    <svg viewBox="0 0 72 68" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="10" y="14" width="32" height="38" rx="2.5" transform="rotate(-10 10 14)" fill="#f8f4f8" stroke="#be9c2d" stroke-width="1.3"/>
      <rect x="14" y="19" width="24" height="24" rx="1" transform="rotate(-10 14 19)" fill="#cfb8dc" opacity="0.7"/>
      <rect x="30" y="16" width="32" height="38" rx="2.5" transform="rotate(8 30 16)" fill="#fdfbfd" stroke="#9b705b" stroke-width="1.2"/>
      <rect x="34" y="21" width="24" height="24" rx="1" transform="rotate(8 34 21)" fill="#b99bc9" opacity="0.58"/>
      <path d="M46 31C48 28 52 29 52 33C52 36 46 39 46 39C46 39 40 36 40 33C40 29 44 28 46 31Z" fill="#4d3455" opacity="0.55" transform="rotate(8 46 34)"/>
    </svg>`,

  /** Flowing lavender silk ribbon spanning footer */
  silkRibbon: `
    <svg viewBox="0 0 960 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-20 76C120 18 280 118 460 66C640 14 800 94 980 34" stroke="#9f80b4" stroke-opacity="0.35" stroke-width="26" stroke-linecap="round"/>
      <path d="M-20 78C120 22 280 114 460 64C640 14 800 90 980 36" stroke="#c8b0d8" stroke-opacity="0.45" stroke-width="14" stroke-linecap="round"/>
      <path d="M-20 78C120 22 280 114 460 64C640 14 800 90 980 36" stroke="#be9c2d" stroke-opacity="0.28" stroke-width="1.2" stroke-dasharray="6 4"/>
    </svg>`,

  /** Small heart marker used inside November 11 calendar cell */
  calendarHeart: `
    <svg viewBox="0 0 36 34" fill="#4d3455" aria-hidden="true">
      <path d="M18 31.8L15.6 29.6C7.1 21.9 1.5 16.8 1.5 10.6C1.5 5.5 5.5 1.5 10.6 1.5C13.5 1.5 16.2 2.8 18 4.9C19.8 2.8 22.5 1.5 25.4 1.5C30.5 1.5 34.5 5.5 34.5 10.6C34.5 16.8 28.9 21.9 20.4 29.6L18 31.8Z"/>
    </svg>`,

  /** Crisp minimal wand icon for Suggested Wishes trigger */
  wandIcon: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8 19 13M17.8 6.2 19 5M3 21l9-9M12.2 6.2 11 5"/>
    </svg>`,

  /** Directions arrow icon */
  directionsIcon: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="3 11 22 2 13 21 11 13 3 11"/>
    </svg>`,

  /** Mini vector gift box icon for floating orbiting decor */
  miniGiftBox(wrap, ribbon) {
    return `
      <svg viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="5" y="14" width="26" height="17" rx="2.2" fill="${wrap}"/>
        <rect x="3" y="10" width="30" height="6" rx="1.8" fill="${wrap}" stroke="rgba(255,255,255,0.28)" stroke-width="0.6"/>
        <rect x="15.5" y="10" width="5" height="21" fill="${ribbon}"/>
        <path d="M18 10C14 5 9 6 11 10H18ZM18 10C22 5 27 6 25 10H18Z" fill="${ribbon}"/>
      </svg>`;
  },

  /** Inline lavender botanical sprig fallback */
  floralSprigFallback: `
    <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M22 128C40 94 58 58 84 22" stroke="#6f7c61" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
      <path d="M36 98C26 92 20 82 22 72C32 76 38 86 36 98Z" fill="#8d9b7d" opacity="0.55"/>
      <path d="M52 72C62 66 72 68 78 76C68 80 58 78 52 72Z" fill="#8d9b7d" opacity="0.5"/>
      <circle cx="82" cy="24" r="10" fill="#a786bc" opacity="0.68"/>
      <circle cx="70" cy="36" r="9" fill="#c3a7d6" opacity="0.72"/>
      <circle cx="88" cy="40" r="8" fill="#8d6ca2" opacity="0.6"/>
      <circle cx="58" cy="52" r="8.5" fill="#d3b9e1" opacity="0.68"/>
      <circle cx="74" cy="54" r="7" fill="#a786bc" opacity="0.65"/>
      <circle cx="46" cy="70" r="7.5" fill="#be9c2d" opacity="0.3"/>
    </svg>`,
};

/**
 * Sanctuary Purple Wedding Invitation â€” Interactive Application
 */

const STORAGE_WISHES = "sp_invite_wishes_v1";
const STORAGE_RSVP = "sp_invite_rsvp_v1";

/* ============================================================
   1. HYDRATE INLINE SVGs & COVER PARTICLES
   ============================================================ */
function hydrateSvgs() {
  document.querySelectorAll("[data-svg]").forEach((el) => {
    const key = el.getAttribute("data-svg");
    if (SVG_ASSETS[key]) {
      el.innerHTML = SVG_ASSETS[key];
    }
  });
}

function initCoverParticles() {
  const container = document.getElementById("cover-particles");
  if (!container) return;
  const glyphs = ["\u2727", "\u22C6", "\u00B7", "\u2022"];
  const count = 20;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const span = document.createElement("span");
    span.className = "ambient-particle";
    span.textContent = glyphs[i % glyphs.length];
    span.style.setProperty("--p-left", `${(i * 19 + 7) % 98}%`);
    span.style.setProperty("--p-size", `${10 + (i % 4) * 4}px`);
    span.style.setProperty("--p-dur", `${9 + (i % 6) * 2.1}s`);
    span.style.setProperty("--p-delay", `${-(i * 0.85)}s`);
    span.style.setProperty("--p-sway", `${(i % 2 === 0 ? 1 : -1) * (20 + (i % 5) * 10)}px`);
    frag.appendChild(span);
  }
  container.appendChild(frag);
}

/* ============================================================
   2. GENTLE AMBIENT HARP AUDIO ENGINE (OFFLINE WEB AUDIO API)
   ============================================================ */
class AmbientMusicPlayer {
  constructor(btnEl) {
    this.btn = btnEl;
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.step = 0;
    // Soft romantic arpeggio chords in F major / D minor (frequencies in Hz)
    this.chords = [
      [174.61, 220.0, 261.63, 349.23], // F
      [146.83, 220.0, 261.63, 329.63], // Dm7
      [196.0, 233.08, 293.66, 349.23], // Gm7
      [130.81, 196.0, 261.63, 329.63], // C
    ];
    this.btn?.addEventListener("click", () => this.toggle());
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playNote(freq, startOffset = 0, duration = 2.6, gainLevel = 0.045) {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc2.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    osc2.frequency.setValueAtTime(freq * 2, now);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.18, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  tick() {
    if (!this.isPlaying) return;
    const chord = this.chords[this.step % this.chords.length];
    chord.forEach((f, idx) => {
      this.playNote(f, idx * 0.42, 3.2, idx === 0 ? 0.05 : 0.032);
    });
    this.step++;
  }

  start() {
    if (this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.isPlaying = true;
    this.updateUI();
    this.tick();
    this.timer = setInterval(() => this.tick(), 2600);
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    this.updateUI();
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
  }

  updateUI() {
    if (!this.btn) return;
    this.btn.classList.toggle("is-playing", this.isPlaying);
    this.btn.setAttribute("aria-pressed", String(this.isPlaying));
    this.btn.setAttribute("aria-label", this.isPlaying ? "Pause music" : "Play music");
  }
}

/* ============================================================
   3. COVER GATE & SCROLL REVEAL
   ============================================================ */
function initCoverGate(music) {
  const cover = document.getElementById("cover-gate");
  const main = document.getElementById("invitation-shell");
  const openBtn = document.getElementById("open-invite-btn");
  const replayBtn = document.getElementById("replay-cover-btn");

  const openInvitation = () => {
    cover.classList.add("is-opening");
    main.hidden = false;
    window.scrollTo({ top: 0, behavior: "auto" });
    music.start();
    setTimeout(() => {
      cover.hidden = true;
      initScrollReveal();
    }, 620);
  };

  openBtn?.addEventListener("click", openInvitation);
  replayBtn?.addEventListener("click", () => {
    cover.hidden = false;
    cover.classList.remove("is-opening");
    window.scrollTo({ top: 0, behavior: "auto" });
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  items.forEach((el) => obs.observe(el));
}

/* ============================================================
   4. COUNTDOWN TIMER & MINI CALENDAR + .ICS
   ============================================================ */
function initCountdown() {
  const target = new Date(WEDDING_DATA.targetISO).getTime();
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  const update = () => {
    const diff = Math.max(0, target - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);
    if (daysEl) daysEl.textContent = String(days);
    if (hoursEl) hoursEl.textContent = String(hours);
    if (minsEl) minsEl.textContent = String(mins);
    if (secsEl) secsEl.textContent = String(secs);
  };
  update();
  setInterval(update, 1000);
}

function renderCalendar() {
  const grid = document.getElementById("cal-grid");
  if (!grid) return;
  const year = WEDDING_DATA.year;
  const month = WEDDING_DATA.monthIndex; // 10 = Nov
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun..6=Sat
  const offset = (firstDay + 6) % 7; // Monday-first offset
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const frag = document.createDocumentFragment();
  for (let i = 0; i < offset; i++) {
    const empty = document.createElement("span");
    empty.className = "cal-cell";
    frag.appendChild(empty);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const cell = document.createElement("span");
    cell.className = "cal-cell";
    if (d === WEDDING_DATA.dayNumber) {
      cell.classList.add("is-wedding");
      cell.innerHTML = `<span class="cal-heart-bg">${SVG_ASSETS.calendarHeart}</span><span class="cal-day-num">${d}</span>`;
      cell.setAttribute("aria-label", `Wedding day: November ${d}, ${year}`);
    } else {
      cell.textContent = String(d);
    }
    frag.appendChild(cell);
  }
  grid.appendChild(frag);
}

function initIcsDownload() {
  const btn = document.getElementById("download-ics-btn");
  btn?.addEventListener("click", () => {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Sanctuary Purple//Wedding Invitation//EN",
      "BEGIN:VEVENT",
      "UID:ankit-ananya-2027@sanctuarypurple",
      "DTSTAMP:20261220T000000Z",
      "DTSTART:20271111T130000Z",
      "DTEND:20271111T183000Z",
      `SUMMARY:${WEDDING_DATA.groomFull} & ${WEDDING_DATA.brideFull}'s Wedding`,
      `LOCATION:${WEDDING_DATA.venueQuery}`,
      "DESCRIPTION:Wedding Ceremony and Reception at Trident Udaipur.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ankit-and-ananya-wedding.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });
}

/* ============================================================
   5. 3D COVERFLOW PHOTO GALLERY & FULLSCREEN LIGHTBOX
   ============================================================ */
function initGallery() {
  const track = document.getElementById("coverflow-track");
  const viewport = document.getElementById("coverflow-viewport");
  const prevBtn = document.getElementById("cf-prev");
  const nextBtn = document.getElementById("cf-next");
  const counterEl = document.getElementById("cf-counter");
  if (!track || !viewport) return;

  const total = GALLERY_PHOTOS.length;
  let active = 0;

  const slides = GALLERY_PHOTOS.map((photo, idx) => {
    const slide = document.createElement("div");
    slide.className = "cf-slide";
    slide.setAttribute("role", "group");
    slide.setAttribute("aria-label", `${idx + 1} of ${total}: ${photo.alt}`);

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.alt;
    img.loading = idx < 5 || idx > total - 3 ? "eager" : "lazy";
    img.onerror = () => {
      slide.innerHTML = `<div class="cf-fallback" style="background:linear-gradient(145deg, ${photo.tone}, #3d2445)"><span class="cf-fallback-mono">A &amp; A</span><span class="cf-fallback-cap">${photo.alt}</span></div>`;
    };
    slide.appendChild(img);

    slide.addEventListener("click", () => {
      if (idx === active) {
        openLightbox(active);
      } else {
        active = idx;
        layout();
      }
    });

    track.appendChild(slide);
    return slide;
  });

  function circularDelta(i) {
    let d = i - active;
    if (d > total / 2) d -= total;
    if (d < -total / 2) d += total;
    return d;
  }

  function layout() {
    const isDesktop = window.innerWidth >= 768;
    const stepX = isDesktop ? 168 : 112;
    slides.forEach((slide, i) => {
      const d = circularDelta(i);
      const absD = Math.abs(d);
      if (absD > 3) {
        slide.style.opacity = "0";
        slide.style.pointerEvents = "none";
        slide.style.zIndex = "0";
        slide.style.transform = `translate(-50%, -50%) translateX(${d * stepX}px) translateZ(-360px) scale(0.55)`;
        slide.classList.remove("is-active");
        return;
      }
      const x = d * stepX * (absD === 1 ? 1 : 0.88);
      const z = -absD * (isDesktop ? 130 : 95);
      const rotY = d === 0 ? 0 : d > 0 ? Math.min(-28 - (absD - 1) * 14, -18) : Math.max(28 + (absD - 1) * 14, 18);
      const scale = d === 0 ? 1 : Math.max(0.68, 1 - absD * 0.14);
      const opacity = d === 0 ? 1 : Math.max(0.28, 1 - absD * 0.28);

      slide.style.transform = `translate(-50%, -50%) translateX(${x}px) translateZ(${z}px) rotateY(${rotY}deg) scale(${scale})`;
      slide.style.opacity = String(opacity);
      slide.style.zIndex = String(10 - absD);
      slide.style.pointerEvents = "auto";
      slide.classList.toggle("is-active", d === 0);
    });
    if (counterEl) {
      counterEl.textContent = `${active + 1} / ${total}`;
    }
  }

  const go = (dir) => {
    active = (active + dir + total) % total;
    layout();
  };

  prevBtn?.addEventListener("click", () => go(-1));
  nextBtn?.addEventListener("click", () => go(1));

  // Touch swipe support
  let startX = 0;
  let swiping = false;
  viewport.addEventListener("pointerdown", (e) => {
    startX = e.clientX;
    swiping = true;
  });
  viewport.addEventListener("pointerup", (e) => {
    if (!swiping) return;
    swiping = false;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 40) {
      go(dx < 0 ? 1 : -1);
    }
  });

  window.addEventListener("resize", layout);
  layout();

  // Lightbox
  const lb = document.getElementById("lightbox-modal");
  const lbImg = document.getElementById("lightbox-img");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");
  const lbClose = document.getElementById("lb-close");
  const lbZoomIn = document.getElementById("lb-zoom-in");
  const lbZoomOut = document.getElementById("lb-zoom-out");

  let lbIndex = 0;
  let lbZoom = 1;

  function updateLightbox() {
    const p = GALLERY_PHOTOS[lbIndex];
    if (!p) return;
    lbImg.src = p.src;
    lbImg.alt = p.alt;
    lbCaption.textContent = p.alt;
    lbCounter.textContent = `${lbIndex + 1} / ${total}`;
    lbZoom = 1;
    lbImg.style.transform = "scale(1)";
  }

  function openLightbox(idx) {
    lbIndex = idx;
    updateLightbox();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lb.hidden = true;
    document.body.style.overflow = "";
    active = lbIndex;
    layout();
  }

  lbClose?.addEventListener("click", closeLightbox);
  lbPrev?.addEventListener("click", () => {
    lbIndex = (lbIndex - 1 + total) % total;
    updateLightbox();
  });
  lbNext?.addEventListener("click", () => {
    lbIndex = (lbIndex + 1) % total;
    updateLightbox();
  });
  lbZoomIn?.addEventListener("click", () => {
    lbZoom = Math.min(2.6, +(lbZoom + 0.35).toFixed(2));
    lbImg.style.transform = `scale(${lbZoom})`;
  });
  lbZoomOut?.addEventListener("click", () => {
    lbZoom = Math.max(1, +(lbZoom - 0.35).toFixed(2));
    lbImg.style.transform = `scale(${lbZoom})`;
  });
  lb?.addEventListener("click", (e) => {
    if (e.target === lb) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") lbPrev?.click();
    if (e.key === "ArrowRight") lbNext?.click();
  });
}

/* ============================================================
   6. WEDDING DAY SCHEDULE TIMELINE
   ============================================================ */
function renderSchedule() {
  const container = document.getElementById("schedule-timeline");
  if (!container) return;
  const motifMap = {
    candle: SVG_ASSETS.candle,
    ink: SVG_ASSETS.inkwell,
    picture: SVG_ASSETS.pictureFrames,
  };
  const frag = document.createDocumentFragment();
  WEDDING_DATA.schedule.forEach((item) => {
    const row = document.createElement("div");
    row.className = "tl-row";
    const motifHtml = item.motif && motifMap[item.motif]
      ? `<span class="tl-motif" aria-hidden="true">${motifMap[item.motif]}</span>`
      : "";
    row.innerHTML = `
      <div class="tl-time-col">
        ${motifHtml}
        <span class="tl-time">${item.time}</span>
      </div>
      <div class="tl-axis" aria-hidden="true"><span class="tl-dot"></span></div>
      <div class="tl-label-col">
        <span class="tl-label">${item.label}</span>
      </div>`;
    frag.appendChild(row);
  });
  container.appendChild(frag);
}

/* ============================================================
   7. GUESTBOOK & SUGGESTED WISHES MODAL
   ============================================================ */
function loadWishes() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_WISHES) || "[]");
    if (Array.isArray(saved) && saved.length) {
      return [...saved, ...INITIAL_WISHES];
    }
  } catch {
    // ignore storage errors
  }
  return [...INITIAL_WISHES];
}

function saveUserWish(wish) {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_WISHES) || "[]");
    existing.unshift(wish);
    localStorage.setItem(STORAGE_WISHES, JSON.stringify(existing.slice(0, 50)));
  } catch {
    // ignore storage errors
  }
}

function initGuestbook() {
  const form = document.getElementById("guestbook-form");
  const nameInput = document.getElementById("wish-name");
  const msgInput = document.getElementById("wish-message");
  const feedback = document.getElementById("gb-feedback");
  const listEl = document.getElementById("wishes-list");

  const wishes = loadWishes();

  function renderWishes() {
    if (!listEl) return;
    listEl.innerHTML = "";
    const frag = document.createDocumentFragment();
    wishes.forEach((w) => {
      const card = document.createElement("article");
      card.className = "wish-card";
      const head = document.createElement("div");
      head.className = "wish-card-head";
      const author = document.createElement("p");
      author.className = "wish-author";
      author.textContent = w.name;
      const time = document.createElement("p");
      time.className = "wish-time";
      time.textContent = w.timestamp;
      const body = document.createElement("p");
      body.className = "wish-body";
      body.textContent = w.message;
      head.append(author, time);
      card.append(head, body);
      frag.appendChild(card);
    });
    listEl.appendChild(frag);
  }

  renderWishes();

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = nameInput.value.trim();
    const message = msgInput.value.trim();
    if (!name || !message) {
      feedback.textContent = "Please enter both your name and wishes.";
      return;
    }
    const newWish = {
      id: `u-${Date.now()}`,
      name,
      timestamp: new Date().toLocaleString("en-US"),
      message,
    };
    wishes.unshift(newWish);
    saveUserWish(newWish);
    renderWishes();
    nameInput.value = "";
    msgInput.value = "";
    feedback.textContent = "Thank you! Your wish has been added.";
    setTimeout(() => {
      if (feedback.textContent.includes("added")) feedback.textContent = "";
    }, 3500);
  });

  // Suggested Wishes Modal
  const openBtn = document.getElementById("open-suggested-wishes-btn");
  const modal = document.getElementById("wishes-modal");
  const relSelect = document.getElementById("wish-rel-select");
  const chipRow = document.getElementById("wish-chip-row");
  const sugList = document.getElementById("suggested-list");
  const showMoreBtn = document.getElementById("show-more-wishes-btn");

  let selectedCat = "all";
  let showAllCats = false;
  let visibleCount = 10;

  WISH_RELATIONSHIPS.forEach((r) => {
    const opt = document.createElement("option");
    opt.value = r.value;
    opt.textContent = r.label;
    relSelect?.appendChild(opt);
  });

  function renderChips() {
    if (!chipRow) return;
    chipRow.innerHTML = "";
    const cats = showAllCats ? WISH_CATEGORIES : WISH_CATEGORIES.filter((c) => c.primary);
    cats.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `wish-chip${selectedCat === c.id ? " is-active" : ""}`;
      btn.textContent = c.label;
      btn.addEventListener("click", () => {
        selectedCat = c.id;
        visibleCount = 10;
        renderChips();
        renderSuggested();
      });
      chipRow.appendChild(btn);
    });
    if (!showAllCats) {
      const extraCount = WISH_CATEGORIES.filter((c) => !c.primary).length;
      const more = document.createElement("button");
      more.type = "button";
      more.className = "wish-chip";
      more.textContent = `+${extraCount}`;
      more.addEventListener("click", () => {
        showAllCats = true;
        renderChips();
      });
      chipRow.appendChild(more);
    }
  }

  function renderSuggested() {
    if (!sugList) return;
    const rel = relSelect?.value || "friend";
    let filtered = SUGGESTED_WISHES.filter((w) => {
      const catOk = selectedCat === "all" || w.cat === selectedCat;
      return catOk;
    });
    // Sort relationship matches first
    filtered.sort((a, b) => Number(b.rel.includes(rel)) - Number(a.rel.includes(rel)));

    sugList.innerHTML = "";
    filtered.slice(0, visibleCount).forEach((w) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "suggested-item";
      btn.textContent = w.text;
      btn.addEventListener("click", () => {
        if (msgInput) {
          msgInput.value = w.text;
          msgInput.focus();
        }
        closeModal("wishes-modal");
      });
      sugList.appendChild(btn);
    });

    if (showMoreBtn) {
      showMoreBtn.hidden = filtered.length <= visibleCount;
    }
  }

  openBtn?.addEventListener("click", () => {
    renderChips();
    renderSuggested();
    openModal("wishes-modal");
  });
  relSelect?.addEventListener("change", renderSuggested);
  showMoreBtn?.addEventListener("click", () => {
    visibleCount += 10;
    renderSuggested();
  });
}

/* ============================================================
   8. RSVP MODAL
   ============================================================ */
function initRsvpModal() {
  const openBtn = document.getElementById("open-rsvp-btn");
  const savedNote = document.getElementById("rsvp-saved-note");
  const form = document.getElementById("rsvp-form");
  const nameInput = document.getElementById("rsvp-name");
  const cardYes = document.getElementById("rsvp-card-yes");
  const cardNo = document.getElementById("rsvp-card-no");
  const conditional = document.getElementById("rsvp-conditional");
  const minusBtn = document.getElementById("guest-minus");
  const plusBtn = document.getElementById("guest-plus");
  const countEl = document.getElementById("guest-count");
  const noteInput = document.getElementById("rsvp-note");
  const submitBtn = document.getElementById("rsvp-submit-btn");
  const successBox = document.getElementById("rsvp-success");
  const successDetail = document.getElementById("rsvp-success-detail");

  let attending = "";
  let guests = 1;

  function loadSavedRsvp() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_RSVP) || "null");
      if (saved && savedNote) {
        savedNote.hidden = false;
        savedNote.textContent =
          saved.attending === "yes"
            ? `RSVP received for ${saved.name} (${saved.guests} guest${saved.guests > 1 ? "s" : ""}).`
            : `RSVP received for ${saved.name} (unable to attend).`;
      }
    } catch {
      // ignore
    }
  }

  function validate() {
    const ok = Boolean(nameInput.value.trim()) && (attending === "yes" || attending === "no");
    submitBtn.disabled = !ok;
  }

  function syncRadios() {
    cardYes.classList.toggle("is-yes", attending === "yes");
    cardNo.classList.toggle("is-no", attending === "no");
    conditional.hidden = attending !== "yes";
    validate();
  }

  form.querySelectorAll('input[name="attending"]').forEach((r) => {
    r.addEventListener("change", () => {
      attending = r.value;
      syncRadios();
    });
  });
  nameInput.addEventListener("input", validate);

  minusBtn?.addEventListener("click", () => {
    guests = Math.max(1, guests - 1);
    countEl.textContent = String(guests);
  });
  plusBtn?.addEventListener("click", () => {
    guests = Math.min(15, guests + 1);
    countEl.textContent = String(guests);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const record = {
      name: nameInput.value.trim(),
      attending,
      guests: attending === "yes" ? guests : 0,
      note: noteInput.value.trim(),
      submittedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_RSVP, JSON.stringify(record));
    } catch {
      // ignore
    }
    form.hidden = true;
    successBox.hidden = false;
    successDetail.textContent =
      attending === "yes"
        ? `We look forward to celebrating with you, ${record.name} (${record.guests} guest${record.guests > 1 ? "s" : ""}).`
        : `We will miss you dearly, ${record.name}. Thank you for letting us know.`;
    loadSavedRsvp();
  });

  openBtn?.addEventListener("click", () => {
    form.hidden = false;
    successBox.hidden = true;
    openModal("rsvp-modal");
  });

  loadSavedRsvp();
}

/* ============================================================
   9. GIFT BOX INTERACTION & MODAL
   ============================================================ */
function initGiftBox() {
  const stage = document.getElementById("open-giftbox-btn");
  const orbit = document.getElementById("giftbox-orbit");
  const mainWrap = document.getElementById("giftbox-main-wrap");

  if (orbit) {
    MINI_GIFT_COLORS.forEach((c, idx) => {
      const el = document.createElement("span");
      el.className = "mini-gift";
      el.innerHTML = SVG_ASSETS.miniGiftBox(c.wrap, c.ribbon);
      el.style.left = `${18 + idx * 11}%`;
      el.style.top = `${52 + (idx % 3) * 8}%`;
      el.style.setProperty("--mg-dur", `${3.8 + (idx % 4) * 0.65}s`);
      el.style.setProperty("--mg-delay", `${-(idx * 0.7)}s`);
      el.style.setProperty("--mg-x", `${(idx % 2 === 0 ? -1 : 1) * (12 + (idx % 3) * 14)}px`);
      orbit.appendChild(el);
    });
  }

  stage?.addEventListener("click", () => {
    mainWrap.classList.remove("is-pop");
    // force reflow to replay pop animation
    void mainWrap.offsetWidth;
    mainWrap.classList.add("is-pop");
    setTimeout(() => openModal("giftbox-modal"), 200);
  });
}

/* ============================================================
   10. MODAL HELPERS
   ============================================================ */
function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

function initModalClosers() {
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeModal(btn.getAttribute("data-close-modal"));
    });
  });
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        closeModal(backdrop.id);
      }
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    document.querySelectorAll(".modal-backdrop").forEach((m) => {
      if (!m.hidden) closeModal(m.id);
    });
  });
}

/* ============================================================
   BOOTSTRAP
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  if (window.SP_ACTIVE_TEMPLATE && window.SP_ACTIVE_TEMPLATE.wedding) {
    Object.assign(WEDDING_DATA, window.SP_ACTIVE_TEMPLATE.wedding);
  }
  hydrateSvgs();
  initCoverParticles();
  const music = new AmbientMusicPlayer(document.getElementById("music-toggle-btn"));
  initCoverGate(music);
  initCountdown();
  renderCalendar();
  initIcsDownload();
  initGallery();
  renderSchedule();
  initGuestbook();
  initRsvpModal();
  initGiftBox();
  initModalClosers();
});

})();

