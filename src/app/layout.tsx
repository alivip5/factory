import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "../styles/globals.css";

const cairo = Cairo({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "مصنع برج العرب للمنتجات الأسمنتية | إنترلوك عالي الجودة",
  description: "مصنع برج العرب متخصص في إنتاج الإنترلوك بأعلى معايير الجودة وبأشكال وسمك متعدد لتلبية كافة احتياجات المشاريع.",
  keywords: "إنترلوك، مصنع برج العرب، منتجات أسمنتية، رصف، طرق، لاندسكيب",
};

import { AuthProvider } from "@/providers/AuthProvider";

// ... existing imports

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={cairo.className}>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}

