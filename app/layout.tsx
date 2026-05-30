import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const themeInitScript = `
try {
  var storedTheme = localStorage.getItem("weboin-theme");
  var theme = storedTheme === "light" || storedTheme === "dark"
    ? storedTheme
    : (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  document.documentElement.dataset.theme = theme;
} catch (error) {
  document.documentElement.dataset.theme = "light";
}
`;

export const metadata: Metadata = {
  metadataBase: new URL("https://weboin.design"),
  title: {
    default: "Weboin | Design, Development, and Strategy",
    template: "%s | Weboin",
  },
  description:
    "Weboin is a modern design agency creating sharp UI/UX, brand systems, websites, and SEO-ready digital experiences for ambitious brands.",
  keywords: [
    "Weboin",
    "design agency",
    "UI UX design",
    "web development",
    "branding",
    "SEO optimization",
    "digital marketing",
  ],
  authors: [{ name: "Weboin" }],
  creator: "Weboin",
  openGraph: {
    title: "Weboin | Design, Development, and Strategy",
    description:
      "A modern design agency creating sharp UI/UX, brand systems, websites, and SEO-ready digital experiences.",
    url: "https://weboin.design",
    siteName: "Weboin",
    images: [
      {
        url: "/images/hero-studio.png",
        width: 1600,
        height: 1000,
        alt: "Weboin design studio website mockups",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Weboin | Design, Development, and Strategy",
    description:
      "Sharp UI/UX, websites, brand systems, and SEO-ready digital experiences for ambitious brands.",
    images: ["/images/hero-studio.png"],
  },
  alternates: {
    canonical: "/",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {children}
      </body>
    </html>
  );
}
