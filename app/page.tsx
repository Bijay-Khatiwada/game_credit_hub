"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  const createRoom = async () => {
  const res = await fetch("/api/room/create", {
    method: "POST",
  });

  const data = await res.json();
  router.push(`/game/${data.id}`);
};


  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-4">
          Game Credit Hub
        </h1>

        <button
          onClick={createRoom}
          className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800"
        >
          Create Game Room
        </button>
      </div>
    </main>
  );
}
