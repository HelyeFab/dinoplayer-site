import { Mulish } from "next/font/google";
import localFont from "next/font/local";

export const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const lobster = localFont({
  src: "./Lobster-Regular.ttf",
  variable: "--font-lobster",
  weight: "400",
  display: "swap",
});
