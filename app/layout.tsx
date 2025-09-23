import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import SoundControl from "./components/SoundControl";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  title: "Ken's Portfolio | Frontend Developer",
  description: "A Portfolio showcasing Ken",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} font-sans antialiased`}>
        {/* Transparent Navbar */}
        <header className="fixed top-0 left-0 w-full z-50 flex justify-end p-7 bg-transparent">
          <SoundControl />
        </header>

        {/* Page Content */}
        <main>{children}</main>
      </body>
    </html>
  );
}
