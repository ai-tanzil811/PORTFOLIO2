import type { Metadata, Viewport } from "next";
import { DM_Mono, Manrope, Syne } from "next/font/google";
import { Header, Footer } from "@/components/Shell";
import { links } from "@/data/links";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-syne",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#081421",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aitanzil.me/"),
  title: "Ashraful Islam Tanzil — AI/ML & Full-Stack Developer",
  description:
    "AI/ML engineer and full-stack developer building energy-aware LLM tooling, biomedical representation pipelines, edge TinyML systems, and web products.",
  keywords:
    "Ashraful Islam Tanzil, Tanzil, ai-tanzil811, AI/ML Engineer, Full-Stack Developer, GreenPEFT, COHERE, Machine Learning",
  authors: [{ name: "Ashraful Islam Tanzil" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Ashraful Islam Tanzil — AI/ML & Full-Stack Developer",
    description:
      "AI/ML engineer and full-stack developer building energy-aware LLM tooling, biomedical representation pipelines, edge TinyML systems, and web products.",
    url: "https://aitanzil.me/",
    siteName: "Ashraful Islam Tanzil",
    images: [
      {
        url: "/images/og-default.png",
        width: 1200,
        height: 630,
        alt: "Ashraful Islam Tanzil — AI/ML & Full-Stack Developer",
      },
    ],
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashraful Islam Tanzil — AI/ML & Full-Stack Developer",
    description:
      "AI/ML engineer and full-stack developer building energy-aware LLM tooling, biomedical representation pipelines, edge TinyML systems, and web products.",
    images: ["/images/og-default.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${syne.variable} ${dmMono.variable}`}
    >
      <body className="antialiased">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <noscript>
          <nav>
            <p>Ashraful Islam Tanzil — AI/ML and Full-Stack Developer.</p>
            <ul>
              <li>
                <a href="https://aitanzil.me/work/greenpeft/">GreenPEFT</a>
              </li>
              <li>
                <a href="https://aitanzil.me/work/cohere/">COHERE</a>
              </li>
              <li>
                <a href="https://aitanzil.me/work/vlm-hallucination/">
                  Frequency-Aware VLM Reliability
                </a>
              </li>
              <li>
                <a href="https://aitanzil.me/work/fall-detection-wearable/">
                  TinyML Fall-Detection Wearable
                </a>
              </li>
              <li>
                <a href={links.github}>GitHub</a>
              </li>
              <li>
                <a href={links.huggingFace}>Hugging Face</a>
              </li>
              <li>
                <a href={links.pypi}>PyPI</a>
              </li>
              <li>
                <a href={links.kaggle}>Kaggle</a>
              </li>
            </ul>
          </nav>
        </noscript>
        <Header />
        {children}
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Ashraful Islam Tanzil",
              alternateName: ["Tanzil", "ai-tanzil811", "aitanzil"],
              url: "https://aitanzil.me/",
              jobTitle: "AI/ML & Full-Stack Developer",
              description:
                "AI/ML engineer and full-stack developer building energy-aware LLM tooling, biomedical representation pipelines, edge TinyML systems, and web products.",
              sameAs: [
                links.github,
                links.huggingFace,
                links.pypi,
                links.kaggle,
                links.linkedin,
                links.x,
                links.figma,
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
