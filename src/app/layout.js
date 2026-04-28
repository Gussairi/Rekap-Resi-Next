import { Instrument_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/layout/site-header";
import SiteFooter from "@/components/layout/site-footer";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Rekap Resi - Company Profile",
  description: "Company profile of Rekap Resi, a leading provider of web development and technology solutions. Learn about our services, team, and mission to deliver innovative solutions for our clients.",
  openGraph: {
    siteName: "Rekap Resi",
    title: "Rekap Resi - Company Profile",
    description: "Company profile of Rekap Resi, a leading provider of web development and technology solutions. Learn about our services, team, and mission to deliver innovative solutions for our clients.",
    images: [
      {
        url: "/business-people-discussing-financial-plan.jpg",
        width: 1200,
        height: 630,
        alt: "Rekap Resi",
      },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}