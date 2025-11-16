// // src/app/layout.tsx  (or dashboard/layout.tsx)
// import { Toaster } from '@/src/components/ui/sonner'
// import './globals.css'

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode
// }) {
//   return (
//     <html lang="en">
//       <body>
//         {children}
//         <Toaster />   {/* <-- Add this line */}
//       </body>
//     </html>
//   )
// }
// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import Header from "@/src/components/Header";
import Sidebar from "@/src/components/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "FBR Invoice Portal",
  description: "Steel Trading Co. - Tax Invoice System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-background text-foreground`}>
        <div className="min-h-screen flex flex-col">
          <Header />
          <div className="flex flex-1">
            {/* <Sidebar /> */}
            <main className="flex-1 p-6 bg-gradient-to-br from-background to-primary-50">
              {children}
            </main>
          </div>
          <footer className="bg-primary-900 text-white py-4 text-center text-sm">
            <p>© 2025 Steel Trading Co. | NTN: 1234567-8 | STN: 1234567890123</p>
          </footer>
        </div>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}