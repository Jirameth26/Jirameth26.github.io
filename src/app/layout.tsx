import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans, Unbounded } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jirameth26.github.io"),
  alternates: {
    canonical: "/",
  },
  title: "Jirameth Juikumjorn — Computer Science & ML Portfolio",
  description:
    "Portfolio of Jirameth Juikumjorn, third-year Computer Science student at RMUTT focused on Machine Learning, model training, and software development.",
  openGraph: {
    type: "website",
    url: "https://jirameth26.github.io",
    title: "Jirameth Juikumjorn — Computer Science & ML Portfolio",
    description:
      "Third-year CS student at RMUTT focused on Machine Learning, model training, EVSense TH, SmartRecyclingBin, and FoundIT.",
    siteName: "Jirameth Juikumjorn",
    images: [
      {
        url: "/og-card.jpg",
        width: 1200,
        height: 675,
        alt: "Jirameth Juikumjorn — Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jirameth Juikumjorn — Computer Science & ML Portfolio",
    description:
      "Computer Science Student @ RMUTT · Machine Learning & Software Development Portfolio.",
    images: ["/og-card.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jirameth Juikumjorn",
  url: "https://jirameth26.github.io/",
  image: "https://jirameth26.github.io/avatar.jpg",
  jobTitle: "Computer Science Student",
  email: "mailto:jirameth.juikumjorn@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Pathum Thani",
    addressCountry: "TH",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Rajamangala University of Technology Thanyaburi (RMUTT)",
  },
  sameAs: ["https://github.com/Jirameth26"],
  knowsAbout: [
    "Machine Learning",
    "Python",
    "FastAPI",
    "TensorFlow",
    "OpenCV",
    "SQL",
    "Software Engineering",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${ibmPlexMono.variable} ${unbounded.variable} scroll-smooth`}
    >
      <head>
        <link rel="preconnect" href="https://cdn.jsdelivr.net" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="antialiased bg-[#04060b] text-[#ffffff] selection:bg-[#1B365D] selection:text-[#ffffff]">
        {children}
      </body>
    </html>
  );
}
