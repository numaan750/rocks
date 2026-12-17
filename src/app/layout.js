import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/mutual-components/Navbar";
import Footer from "@/mutual-components/Footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata = {
  title: "Rock Identifier | Discover the World of Rocks",
  description:
    "Identify rocks and gemstones, explore their characteristics, and discover more with Rock Identifier.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
