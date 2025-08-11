import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Chirag Jethva | Full Stack Developer",
  description:
    "Portfolio of Chirag Jethva – A passionate Full Stack Web Developer specializing in creating high-quality, scalable, and user-friendly web and mobile solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Favicon */}
        <link rel="icon" href="/icons/favicon.png" type="image/x-icon" />

        {/* Meta tags for SEO */}
        <meta name="title" content="Chirag Jethva | Full Stack Developer" />
        <meta
          name="description"
          content="Explore the portfolio of Chirag Jethva, a skilled Full Stack Developer delivering high-quality web and mobile applications with modern technologies."
        />
        <meta
          name="keywords"
          content="Chirag Jethva, Full Stack Developer, Web Development, Mobile App Development, React, Node.js, Next.js, Flutter, MongoDB, AWS"
        />
        <meta name="author" content="Chirag Jethva" />

        {/* Open Graph for social media */}
        <meta property="og:title" content="Chirag Jethva | Full Stack Developer" />
        <meta
          property="og:description"
          content="Portfolio of Chirag Jethva – Full Stack Developer building scalable and efficient digital solutions."
        />
        <meta property="og:image" content="/favicon.ico" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.kncfuturetech.com" />

        {/* Responsive */}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
