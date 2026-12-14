import { Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import PWARegister from "@/components/PWARegister";
import FloatingContact from "@/components/FloatingContact";
import Footer from "@/components/Footer";

// ✅ Load your local fonts

export const metadata = {
  title: "My Portfolio - All About Me!",
  description: "My professional profile and resume portfolio ",
  manifest: "/manifest.webmanifest",
  themeColor: "#0f172a",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Micah Portfolio",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="text-gray-700">
        <PWARegister />
        <Toaster />
        <FloatingContact />

        {children}
        <Footer />
      </body>
    </html>
  );
}
