import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Darshan Karna | Data Science & Marketing Portfolio",
  description: "Personal dashboard for Darshan Karna, highlighting expertise in Data Science and Social Media Marketing.",
};

import ParticleBackground from "@/components/layout/ParticleBackground";
import Preloader from "@/components/layout/Preloader";
import { Cursor } from "@/components/ui/inverted-cursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {`
            try {
              const storedTheme = localStorage.getItem("darshan-theme");
              const theme = storedTheme === "light" || storedTheme === "dark" ? storedTheme : "dark";
              document.documentElement.dataset.theme = theme;
              document.documentElement.style.colorScheme = theme;
            } catch (error) {
              document.documentElement.dataset.theme = "dark";
              document.documentElement.style.colorScheme = "dark";
            }
          `}
        </Script>
      </head>
      <body
        className={`${outfit.variable} antialiased font-sans`}
        suppressHydrationWarning
      >
        <Preloader>
          <Cursor size={20} />
          <ParticleBackground />
          {children}
        </Preloader>
      </body>
    </html>
  );
}
