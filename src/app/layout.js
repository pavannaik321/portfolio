import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Pavan Naik",
  description: "A sleek and modern portfolio template designed for creatives",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-[#151312] text-white antialiased">

        {children}
      </body>
    </html>
  );
}