import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Newsreader, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Johnson Ojo — Senior Frontend Engineer & EdTech Builder",
  description:
    "Portfolio of Johnson Ojo, a Senior Frontend Engineer at Bell building scalable React & Next.js web applications and 12+ EdTech learning platforms including Adaptive Engine, Petit à Petit, Brain Bounce, DriveTest Pro, and AWS Study Notes.",
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
  },
  openGraph: {
    title: "Johnson Ojo — Senior Frontend Engineer & EdTech Builder",
    description:
      "Explore 12+ EdTech websites, learning tools, and 8+ years of frontend engineering work by Johnson Ojo.",
    url: "https://cosmic-portfolio-puce.vercel.app",
    siteName: "Johnson Ojo",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
