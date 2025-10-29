"use client";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function UserCard({ user }: { user: User }) {
  return (
    <div className="border border-zinc-200 dark:border-zinc-700 rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-200">
      <p className="text-xl text-zinc-800 dark:text-zinc-100 font-medium mb-2">{user.name}</p>
      <p className="text-zinc-600 dark:text-zinc-400">{user.email}</p>
      <p className="mt-4 text-sm text-zinc-500">ID : {user.id}</p>
    </div>
  );
}
