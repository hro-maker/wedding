"use client";

import "./globals.css";
import { ReactNode } from "react";
import MuiProvider from "./providers/MuiProvider";

import { Inter, Roboto_Mono } from "next/font/google";

// Google Fonts: only CSS variables
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-mono" });

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html className={`${inter.variable} ${robotoMono.variable}`} lang="en">
      <body className="antialiased">
        {/* Client-side provider wrapper */}
        <MuiProvider>
          {children}
        </MuiProvider>
      </body>
    </html>
  );
}
