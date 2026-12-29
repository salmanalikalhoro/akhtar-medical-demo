import "./globals.css";

export const metadata = {
  title: "Akhtar Medical Supplier — Medical Equipment Store Pakistan",
  description:
    "Medical equipment online store in Pakistan. Cash on Delivery, WhatsApp ordering and nationwide delivery. Wrist blood pressure monitors, diagnostic tools and mother & baby products.",
  keywords: [
    "medical equipment Pakistan",
    "blood pressure monitor",
    "reflex hammer",
    "fetal doppler",
    "medical supplier",
    "COD medical store",
  ],
  openGraph: {
    title: "Akhtar Medical Supplier",
    description: "Medical equipment store — Cash on Delivery across Pakistan.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
