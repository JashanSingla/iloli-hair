import type { Metadata, Viewport } from "next";
import { EB_Garamond } from "next/font/google";
import "./globals.css";
import "./site.css";

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: "400",
  style: ["normal"],
  display: "swap",
  variable: "--font-eb-garamond",
});

const description =
  "私達にできることは、常に美を追求し、お客様の美しく在りたいという願いを叶えること。お客様の色と私達の色が、このサロンで色とりどり、美しく輝くように。スタッフ一人一人が真剣に美に向き合い、最高の技術・知識を提供します。";

export const metadata: Metadata = {
  metadataBase: new URL("https://iloli-hair.com/"),
  title: "ILOLI HAIR",
  description,
  openGraph: {
    title: "ILOLI HAIR",
    type: "website",
    url: "https://iloli-hair.com/",
    images: ["https://iloli-hair.com/images/ogp.png"],
    description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className={ebGaramond.variable}>
      <body>{children}</body>
    </html>
  );
}
