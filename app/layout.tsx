import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Member Engagement Scorer",
  description: "Score Discord member engagement for community managers. Track message frequency, reaction patterns, and participation with automated alerts."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a056ae07-f235-4195-8477-816bfd5865cb"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">
        {children}
      </body>
    </html>
  );
}
