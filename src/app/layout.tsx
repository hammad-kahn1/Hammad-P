import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { MotionProvider } from "@/components/animations/motion-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Developer Portfolio`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: `${siteConfig.name} Portfolio`,
  authors: [{ name: siteConfig.name, url: siteConfig.links.github }],
  creator: siteConfig.name,
  keywords: ["Hammad Khan", "Developer", "Portfolio", "Web Development", "Software Projects"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.name} | Developer Portfolio`,
    description: siteConfig.description,
    siteName: `${siteConfig.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Developer Portfolio`,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <MotionProvider>
          <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
            <div className="absolute left-[-10%] top-[-10%] h-[32rem] w-[32rem] rounded-full bg-accent-blue/10 blur-3xl" />
            <div className="absolute right-[-10%] top-[20%] h-[28rem] w-[28rem] rounded-full bg-accent-purple/10 blur-3xl" />
            <div className="absolute bottom-[-10%] left-[20%] h-[26rem] w-[26rem] rounded-full bg-accent-cyan/10 blur-3xl" />
          </div>
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
