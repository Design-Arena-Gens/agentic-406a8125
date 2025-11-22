import {
  Geist,
  Geist_Mono,
  Poppins,
  Scheherazade_New,
  Amiri,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-display-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const scheherazade = Scheherazade_New({
  variable: "--font-calligraphy",
  subsets: ["arabic"],
  weight: ["400", "600"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-script",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata = {
  title: "Noor Madrasa Sanctuary",
  description:
    "A serene 3D cartoon scene of a peaceful Islamic madrasa filled with joyful recitation and warm golden light.",
  keywords: [
    "Islamic classroom",
    "madrasa art",
    "Quran recitation",
    "3D cartoon illustration",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} ${scheherazade.variable} ${amiri.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
