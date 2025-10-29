import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className="bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-50 font-sans">
        
        {/* HEADER commun */}
        <header className="py-4 border-b border-zinc-200 dark:border-zinc-800 text-center">
          <h1 className="text-2xl font-semibold">Mon site Next.js</h1>
          <nav className="mt-2 flex justify-center gap-4 text-sm">
            {/* <a href="/" className="hover:underline">Accueil</a> */}
            <a href="/users" className="hover:underline">Utilisateurs</a>
          </nav>
        </header>

        {/* CONTENU propre à chaque page */}
        <main className="min-h-[calc(100vh-160px)] flex items-center justify-center p-10">
          {children}
        </main>

        {/* FOOTER commun */}
        <footer className="py-4 border-t border-zinc-200 dark:border-zinc-800 text-center text-sm text-zinc-500">
          © {new Date().getFullYear()} - Next.js
        </footer>
      </body>
    </html>
  );
}
