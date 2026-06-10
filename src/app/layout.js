import { Press_Start_2P, Share_Tech_Mono } from "next/font/google";
import "./globals.css";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start-var",
});

const shareTechMono = Share_Tech_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-share-tech-var",
});

export const metadata = {
  title: "PROF. MARUF HASAN | CORE_DATA",
  description: "Secure gateway for research and strategic collaborations.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${pressStart2P.variable} ${shareTechMono.variable} dark`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-background-obsidian text-on-background font-body-md text-body-md pixel-grid selection:bg-electric-cyan selection:text-background-obsidian min-h-screen">
        {children}
      </body>
    </html>
  );
}
