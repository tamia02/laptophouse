export const business = {
  nameEn: "Laptop House",
  nameHi: "लैपटॉप हाउस",
  tagline: "Kanpur's Most Trusted Laptop Destination",
  taglineHi: "कानपुर का भरोसेमंद लैपटॉप स्टोर",
  founded: 2009,
  yearsTrusted: new Date().getFullYear() - 2009,
  rating: 4.7,
  reviewCount: 1533,
  phoneDisplay: "089571 97878",
  phoneHref: "+918957197878",
  whatsappHref: "https://wa.me/918957197878",
  address: {
    line1: "UGC 6, Second Floor, Somdutt Plaza",
    line2: "Civil Lines, Kanpur, Uttar Pradesh – 208001",
    mapsQuery: "Laptop House, Somdutt Plaza, Civil Lines, Kanpur",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Laptop+House+Somdutt+Plaza+Civil+Lines+Kanpur",
    mapsEmbedSrc:
      "https://www.google.com/maps?q=Laptop+House+Somdutt+Plaza+Civil+Lines+Kanpur&output=embed",
  },
  hours: [
    { day: "Monday", open: "11:00 AM", close: "8:00 PM" },
    { day: "Tuesday", open: "11:00 AM", close: "8:00 PM" },
    { day: "Wednesday", open: "11:00 AM", close: "8:00 PM" },
    { day: "Thursday", open: "11:00 AM", close: "8:00 PM" },
    { day: "Friday", open: null, close: null, closed: true },
    { day: "Saturday", open: "11:00 AM", close: "8:00 PM" },
    { day: "Sunday", open: "11:00 AM", close: "8:00 PM" },
  ],
};

export const categories = [
  {
    title: "Laptops",
    titleHi: "लैपटॉप",
    desc: "Business, gaming & student laptops from every major brand — new and certified pre-owned.",
    icon: "laptop",
  },
  {
    title: "Accessories",
    titleHi: "एक्सेसरीज़",
    desc: "Bags, mice, RAM, SSDs, chargers, docking stations — genuine parts, in stock.",
    icon: "mouse",
  },
  {
    title: "Repairs & Service",
    titleHi: "रिपेयर सेवा",
    desc: "Screen, keyboard, battery, motherboard-level repair with transparent diagnostics.",
    icon: "wrench",
  },
  {
    title: "Brands We Carry",
    titleHi: "ब्रांड्स",
    desc: "HP, Dell, Lenovo, Asus, Acer, Apple & more — the abundant range Kanpur trusts.",
    icon: "layers",
  },
];

export const whyChooseUs = [
  {
    title: "Genuine Products, Always",
    desc: "Every laptop and part sold is 100% authentic with manufacturer warranty — no exceptions, no duplicates.",
  },
  {
    title: "Fair Pricing, Real Service",
    desc: "Our prices reflect genuine stock, expert diagnostics and after-sale support — not just a number on a tag. You pay for peace of mind.",
  },
  {
    title: `${new Date().getFullYear() - 2009}+ Years in Civil Lines`,
    desc: "Since 2009, one address, one reputation — built purely on repeat customers and word of mouth.",
  },
  {
    title: "Delivery + In-Store Pickup",
    desc: "Order ahead and collect at the counter, or get it delivered across Kanpur — your choice.",
  },
];

export const reviews = [
  {
    name: "Rohan S.",
    text: "Went in comparing three shops. Laptop House actually showed me the specs and let me test before buying — no pressure, no upsell drama.",
  },
  {
    name: "Priya M.",
    text: "My laptop's motherboard was declared dead everywhere else. These guys repaired it in two days and it's still running a year later.",
  },
  {
    name: "Ankit V.",
    text: "Slightly higher than the grey-market guy near the station — but I got a bill, a warranty card, and a number that actually picks up. Worth it.",
  },
  {
    name: "Simran K.",
    text: "Bought 12 laptops for our office in one go. They handled the corporate quote, delivery and setup without a single follow-up call needed from my side.",
  },
  {
    name: "Deepak T.",
    text: "Been buying from them since 2015. Never once sold me something duplicate or refurbished without telling me first.",
  },
];
