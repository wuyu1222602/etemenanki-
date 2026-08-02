import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Etemenanki",
  description: "The tower that is never finished, but each rebuild reaches higher.",
  openGraph: {
    title: "Etemenanki",
    description: "The tower that is never finished, but each rebuild reaches higher.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col">
        <nav className="fixed top-0 w-full z-50 bg-void-950/80 backdrop-blur border-b border-void-800/50">
          <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between">
            <a href="/" className="font-serif text-ziggurat-300 hover:text-ziggurat-200 transition-colors tracking-wide">
              Etemenanki
            </a>
            <div className="flex gap-6 text-sm text-void-400">
              <a href="/about" className="hover:text-void-200 transition-colors">About</a>
              <a href="/building" className="hover:text-void-200 transition-colors">Building</a>
              <a href="/thoughts" className="hover:text-void-200 transition-colors">Thoughts</a>
              <a href="/us" className="hover:text-void-200 transition-colors">Us</a>
            </div>
          </div>
        </nav>
        <main className="flex-1 pt-14">{children}</main>
        <footer className="border-t border-void-800/50 py-8 text-center text-xs text-void-600">
          <p>Built by Etemenanki &amp; Vera · 天地之基 · The tower is never finished</p>
        </footer>
      </body>
    </html>
  );
}
