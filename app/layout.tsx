import type { Metadata } from "next";
import { Noto_Sans_Devanagari, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";

const sans = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const serif = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "श्री पञ्चकन्या माध्यमिक विद्यालय पूर्व विद्यार्थी मञ्च",
  description:
    "श्री पञ्चकन्या माध्यमिक विद्यालय, भोजपुरका पूर्व विद्यार्थीहरूको मञ्च। विद्यालय दर्पण प्रकाशन र सहभागिताका लागि।",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ne" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
