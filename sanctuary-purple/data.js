/**
 * Sanctuary Purple Wedding Invitation — Data & Copy
 * Faithful sample content matching the template demo.
 */

export const WEDDING_DATA = {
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
export const GALLERY_PHOTOS = [
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    alt: "Ankit & Ananya — Golden Hour Portrait",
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

export const INITIAL_WISHES = [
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

export const WISH_RELATIONSHIPS = [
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

export const WISH_CATEGORIES = [
  { id: "all", label: "All", primary: true },
  { id: "classic", label: "Classic lines", primary: true },
  { id: "religious", label: "Religious", primary: true },
  { id: "short", label: "Short", primary: true },
  { id: "heartfelt", label: "Heartfelt", primary: false },
  { id: "cant_attend", label: "Can't attend", primary: false },
  { id: "funny", label: "Funny", primary: false },
  { id: "rhymes", label: "Rhymes", primary: false },
];

export const SUGGESTED_WISHES = [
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

export const MINI_GIFT_COLORS = [
  { wrap: "#a42f34", ribbon: "#d4af37", label: "Red" },
  { wrap: "#7d2328", ribbon: "#e8c87d", label: "Burgundy" },
  { wrap: "#f3eef2", ribbon: "#9b705b", label: "Ivory" },
  { wrap: "#e6b84c", ribbon: "#7a5330", label: "Gold" },
  { wrap: "#3d6b56", ribbon: "#d4af37", label: "Emerald" },
  { wrap: "#6e2432", ribbon: "#be9c2d", label: "Crimson" },
  { wrap: "#5e7d5a", ribbon: "#e3d6c8", label: "Sage" },
];
