import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/mutual-components/Navbar";
import Footer from "@/mutual-components/Footer";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: siteUrl,
  title: "Rock Identifier | Identify Rocks & Gemstones",
  description:
    "Identify rocks, minerals, crystals, and gemstones from a photo, then explore useful details about every find with Rock Identifier.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en-US" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
