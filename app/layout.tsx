import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "Slow Bar — ร้านกาแฟที่ให้เวลาคุณได้หายใจ",
  description:
    "Slow Bar คือพื้นที่เงียบสงบสำหรับคนที่อยากจิบกาแฟช้า ๆ เพลิดเพลินกับบรรยากาศอบอุ่น และค้นพบรสชาติที่แท้จริง",
  openGraph: {
    title: "Slow Bar Coffee",
    description: "กาแฟดี บรรยากาศดี ใช้ชีวิตช้า ๆ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${playfair.variable} ${lato.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
