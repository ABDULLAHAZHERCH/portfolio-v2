import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono, Syne } from "next/font/google";
import { abdullahAzherChaudhary } from "@/data/abdullah_azher_chaudhary.data";
import "./globals.css";

// Load only the exact weights used across the UI; disable preload on multi-weight
// secondary fonts whose extra weights render on hover/expanded panels so Chrome
// never warns about unused preloaded .woff2 resources.
const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});

const { identity, contact, skills } = abdullahAzherChaudhary;
const siteTitle = `${identity.fullName} — ${identity.shortTitle}`;
const keywords = [
  identity.fullName,
  identity.shortTitle,
  ...skills.flatMap((group) => group.items),
];

export const metadata: Metadata = {
  metadataBase: new URL(contact.website),
  alternates: {
    canonical: "/",
  },
  title: {
    default: siteTitle,
    template: `%s — ${identity.fullName}`,
  },
  description: identity.summary,
  keywords,
  applicationName: identity.fullName,
  authors: [{ name: identity.fullName, url: contact.website }],
  creator: identity.fullName,
  icons: {
    icon: "/favicon.ico",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: contact.website,
    siteName: identity.fullName,
    title: siteTitle,
    description: identity.summary,
    images: [{ url: identity.portrait, alt: identity.fullName }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: identity.summary,
    images: [identity.portrait],
  },
};

export const viewport: Viewport = {
  themeColor: "#0C0C0E",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
