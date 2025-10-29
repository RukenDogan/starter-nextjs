"use client";
import { useEffect, useState } from "react";
import UserCard from "./components/UserCard";

export default function UsersPage() {
  const [user, setUser] = useState<{ id: number; name: string; email: string } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch("/api/user");
        const data = await res.json();
        setUser(data);
      } catch (error) {
        console.error("Erreur lors du chargement de l'utilisateur :", error);
      } finally {
        setLoading(false);
      }
    }

    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
        <p className="text-zinc-700 dark:text-zinc-300 text-lg">Chargement...</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col items-center gap-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-lg p-12">
        <h1 className="text-3xl font-semibold text-zinc-900 dark:text-zinc-100">
          Informations utilisateur 👤
        </h1>

        {user ? (
          <UserCard user={user} />
        ) : (
          <p className="text-zinc-600 dark:text-zinc-400">Aucun utilisateur trouvé.</p>
        )}
      </main>
    </div>
  );
}
