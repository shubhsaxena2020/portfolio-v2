import type { Metadata } from "next";
import { Geist, Geist_Mono, Big_Shoulders } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { ThemeSwitcher } from "@/components/theme-switcher";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
  adjustFontFallback: false,
});

const title = "Shubh Saxena — Engineering that ships";
const description =
  "Engineering that ships—and holds up under real use. Local-first knowledge engines, computer vision pipelines, multi-agent orchestration, and client web work.";

// The share picture comes from app/opengraph-image.jpg.
export const metadata: Metadata = {
  metadataBase: new URL("https://shubhbuilds.com"),
  title,
  description,
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Shubh Saxena",
    title,
    description,
  },
  twitter: { card: "summary_large_image", title, description },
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
      className={`${geistSans.variable} ${geistMono.variable} ${bigShoulders.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
          themes={["light", "dark", "jungle"]}
        >
          {/* Fixed viewport-pinned grid-pattern backdrop — immune to sticky/fixed-bg desync */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-0 bg-background bg-[repeating-linear-gradient(0deg,var(--border)_0_1px,transparent_1px_32px),repeating-linear-gradient(90deg,var(--border)_0_1px,transparent_1px_32px)]"
          />
          <SiteHeader themeSwitcherSlot={<ThemeSwitcher />} />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
