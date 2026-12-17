import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SmoothScroll } from "@/components/smooth-scroll";
import Nav from "@/components/nav";
import PullCord from "@/components/pull-cord";
import CustomCursor from "@/components/custom-cursor";
import ScrollProgress from "@/components/scroll-progress";
import Footer from "@/components/footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://anayaportfolio.vercel.app"),
  title: "Anaya Awais — Portfolio",
  description:
    "Anaya Awais is a web developer, graphic designer, MUN director and leadership advocate from APSACS Fort Road, Pakistan — combining technology, advocacy and leadership.",
  openGraph: {
    title: "Anaya Awais — Portfolio",
    description:
      "Web developer, graphic designer, MUN director and leadership advocate.",
    type: "website",
    siteName: "Anaya Awais Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anaya Awais — Portfolio",
    description:
      "Web developer, graphic designer, MUN director and leadership advocate.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f1" },
    { media: "(prefers-color-scheme: dark)", color: "#080b11" },
  ],
};

const themeBoot = `try{var t=localStorage.getItem('anaya-theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.classList.toggle('dark',t==='dark');document.documentElement.style.colorScheme=t;}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body
        className={`${jakarta.variable} font-sans antialiased`}
        suppressHydrationWarning
      >
        <ThemeProvider>
          <SmoothScroll>
            <Nav />
            <PullCord />
            <CustomCursor />
            <ScrollProgress />
            <main>{children}</main>
            <Footer />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
