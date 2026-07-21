import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata = {
  title: "Priyanshu Raj — Full-Stack Web Developer",
  description:
    "Portfolio of Priyanshu Raj, a full-stack web developer building fast, polished web products with the MERN stack.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${spaceGrotesk.variable} ${manrope.variable} antialiased bg-[#07070c] text-[#f3f3f6]`}>
        {children}
      </body>
    </html>
  );
}
