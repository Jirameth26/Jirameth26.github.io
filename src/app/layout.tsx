import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jirameth26.github.io"),
  title: "Jirameth Juikumjorn — Computer Science & ML Portfolio",
  description:
    "Portfolio of Jirameth Juikumjorn, Computer Science student at RMUTT focused on Machine Learning, model training, and software development.",
  openGraph: {
    type: "website",
    url: "https://jirameth26.github.io",
    title: "Jirameth Juikumjorn — Computer Science & ML Portfolio",
    description:
      "Third-year CS student at RMUTT focused on Machine Learning, model training, EVSense TH, SmartRecyclingBin, and FoundIT.",
    siteName: "Jirameth Juikumjorn",
    images: [
      {
        url: "/projects/evsense.jpg",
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
    images: ["/projects/evsense.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="antialiased bg-[#EEF2F7] text-[#1D1D1F] selection:bg-[#1B365D]/15 selection:text-[#1B365D]">
        {children}
      </body>
    </html>
  );
}
