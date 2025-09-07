import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Geist } from "next/font/google";
import { Playfair_Display } from "next/font/google";

const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair-display",
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`font-sans ${geistSans.variable} ${playfairDisplay.variable} antialiased`}>
      <Component {...pageProps} />
    </div>
  );
}
