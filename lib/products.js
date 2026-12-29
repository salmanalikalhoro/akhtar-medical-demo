export const WHATSAPP_NUMBER = "923410997701";
export const WHATSAPP_DISPLAY = "0341 0997701";

export const categories = [
  { id: "all", label: "All Products", urdu: "تمام پروڈکٹس", icon: "✚" },
  { id: "monitoring", label: "Monitoring", urdu: "مانیٹرنگ", icon: "◉" },
  { id: "diagnostic", label: "Diagnostic", urdu: "تشخیص", icon: "◎" },
  { id: "mother-baby", label: "Mother & Baby", urdu: "ماں اور بچہ", icon: "♡" },
];

export const products = [
  {
    id: "wrist-bp-monitor",
    name: "Wrist Blood Pressure Monitor",
    urduName: "کلائی بلڈ پریشر مانیٹر",
    category: "monitoring",
    categoryLabel: "Monitoring",
    image: "/images/wrist-bp-monitor.jpg",
    badge: "LED Display",
    short: "LED digital display with oscillometric measurement for easy home readings.",
    features: [
      "LED digital display",
      "Oscillometric measurement",
      "13.5–19.5 cm wrist circumference",
      "Compact wrist design",
    ],
  },
  {
    id: "reflex-hammer",
    name: "Reflex Hammer",
    urduName: "ریفلیکس ہیمر",
    category: "diagnostic",
    categoryLabel: "Diagnostic",
    image: "/images/reflex-hammer.jpg",
    badge: "Clinical Tool",
    short: "Lightweight reflex hammer for neurological examination in clinics and hospitals.",
    features: [
      "Lightweight design",
      "For neurological examination",
      "Comfortable metal handle",
      "Multiple colour options",
    ],
  },
  {
    id: "fetal-doppler",
    name: "Fetal Doppler",
    urduName: "فیٹل ڈوپلر",
    category: "mother-baby",
    categoryLabel: "Mother & Baby",
    image: "/images/fetal-doppler.jpg",
    badge: "3.0 MHz",
    short: "Listen to your baby's heartbeat anytime with a clear, portable design.",
    features: [
      "3.0 MHz high sensitivity",
      "Clear sound",
      "Easy to use",
      "Portable design",
    ],
  },
];

export function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
