import type { Metadata } from "next";
import "@fontsource/great-vibes/400.css";
import "@fontsource/caveat/400.css";
import "@fontsource/caveat/600.css";
import "@fontsource/caveat/700.css";
import "@fontsource/quicksand/400.css";
import "@fontsource/quicksand/500.css";
import "@fontsource/quicksand/600.css";
import "@fontsource/quicksand/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happiest Birthday Healer 🎂 — Ninaivugal & Wishes",
  description:
    "Happiest Birthday Healer! Dark purple & white-la alagana Polaroids, birthday vaazhthukkal, kadithangal, isai, apram marakka mudiyadha ninaivugal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link
          rel="icon"
          href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🎀</text></svg>"
        />
      </head>
      <body className="antialiased selection:bg-[#9333EA] selection:text-white">
        {children}
      </body>
    </html>
  );
}
