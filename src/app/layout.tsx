import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jirameth26.github.io"),
  title: "Jirameth Juikumjorn — Computer Science Student",
  description:
    "Jirameth Juikumjorn is a Computer Science student at RMUTT building offline-first mobile pipelines, applied machine learning models, and structured full-stack web systems.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Jirameth Juikumjorn — Computer Science Student",
    description:
      "Applied machine learning, offline-first data pipelines, and full-stack software engineering.",
    url: "https://jirameth26.github.io",
    siteName: "Jirameth Juikumjorn",
    images: [
      {
        url: "/og-card-v2.jpg",
        width: 1200,
        height: 630,
        alt: "Jirameth Juikumjorn — Software & ML Portfolio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jirameth Juikumjorn — Computer Science Student",
    description:
      "Applied machine learning, offline-first data pipelines, and full-stack software engineering.",
    images: ["/og-card-v2.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jirameth Juikumjorn",
    url: "https://jirameth26.github.io",
    sameAs: ["https://github.com/Jirameth26"],
    jobTitle: "Computer Science Student",
    affiliation: {
      "@type": "CollegeOrUniversity",
      name: "Rajamangala University of Technology Thanyaburi (RMUTT)",
    },
    knowsAbout: [
      "Machine Learning",
      "Software Development",
      "Python",
      "FastAPI",
      "Flutter",
      "SQL",
    ],
  };

  return (
    <html lang="en" className={`${inter.variable} dark`}>
      <head>
        <link
          rel="preconnect"
          href="https://cdn.jsdelivr.net"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-[#0F1D33] text-[#94A3B8] antialiased selection:bg-[#7DD3FC]/25 selection:text-[#E0F2FE]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
