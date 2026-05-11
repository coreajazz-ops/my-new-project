import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "My New Project",
  description: "Next.js + FastAPI starter",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
