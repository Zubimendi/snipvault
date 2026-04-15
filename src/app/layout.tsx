import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SnipVault | AI-Powered Snippet Manager",
  description: "Securely store, organize, and explain your code snippets with AI.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-[#0a0a0b] text-white antialiased`}>
        <Providers>
          <div className="relative flex min-h-screen flex-col">
            {/* Background Decorative Elements */}
            <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/10 via-transparent to-transparent pointer-events-none" />
            <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-cyan-500/5 via-transparent to-transparent pointer-events-none" />
            
            <Navbar />
            <main className="flex-1">
              <div className="container mx-auto px-4 py-8">
                {children}
            </div>
            </main>
            
            <footer className="border-t border-white/5 bg-black/20 py-8 backdrop-blur-md">
              <div className="container mx-auto px-4 text-center text-sm text-white/40">
                &copy; {new Date().getFullYear()} SnipVault. Built for developers by Antigravity.
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}
