import type { Metadata } from "next";
import { Manrope, Sora } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { ProgressBar } from "@/components/ui/ProgressBar";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Welocity x WeWork India - Member Hiring Partnership",
  description:
    "WeWork India members get AI hiring through Welocity at 7% per hire. Shortlist in 48 hours. Free enrolment. Earn credits on every placement.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-ink">
        <div className="grain" aria-hidden="true" />
        <ProgressBar />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
