import type { Metadata } from "next";
// import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import { AuthProvider } from "@/context/AuthContext";
import AIChatBot from "@/components/ai/AIChatBot";

/*
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});
*/

export const metadata: Metadata = {
  title: "Habit Galaxy",
  description: "A gamified habit tracker that turns your progress into a universe.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col bg-[#0a0a0b] text-gray-100 selection:bg-blue-500/30 selection:text-white font-sans">
        <AuthProvider>
          <Navigation />
          <main className="flex-1 flex flex-col w-full relative z-0">
            {children}
          </main>
          <AIChatBot />
        </AuthProvider>
      </body>
    </html>
  );
}
