import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "South Indian VAS | Premium Virtual Assistance Services",
  description:
    "South Indian VAS provides professional virtual assistance solutions for startups, entrepreneurs and enterprises — administrative support, customer support, data entry, AI-assisted workflows and more.",
  keywords: [
    "Virtual Assistance Service",
    "South Indian VAS",
    "Virtual Assistant India",
    "Remote Business Support",
    "Executive Virtual Assistant",
    "Customer Support Outsourcing",
  ],
  openGraph: {
    title: "South Indian VAS | Premium Virtual Assistance Services",
    description:
      "Helping startups, entrepreneurs and enterprises with reliable remote business support.",
    url: "https://www.southindianvas.com",
    siteName: "South Indian VAS",
    type: "website",
  },
  metadataBase: new URL("https://www.southindianvas.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
