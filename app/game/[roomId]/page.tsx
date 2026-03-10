"use client";

import { useState, use } from "react";

interface Player {
  name: string;
  credits: number;
}

interface GameRoom {
  id: string;
  players: Player[];
  startingCredits: number;
  pot: number;
}

export default function GamePage({
  params,
}: {
  params: Promise<{ roomId: string }>;
}) {
  const { roomId } = use(params);

  const [name, setName] = useState("");
  const [room, setRoom] = useState<GameRoom | null>(null);
  const [joining, setJoining] = useState(false);

  const joinRoom = async () => {
    if (!name.trim()) return;

    setJoining(true);

    const res = await fetch("/api/room/join", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        roomId,
        name,
      }),
    });

    const data = await res.json();
    setRoom(data);
  };

  if (!room) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-6 rounded-xl shadow w-full max-w-sm">
          <h1 className="text-xl font-bold mb-4 text-black">
            Join Game
          </h1>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full border px-3 py-2 rounded mb-3 text-black"
          />

          <button
            onClick={joinRoom}
            disabled={joining}
            className="w-full bg-black text-white py-2 rounded disabled:opacity-50"
          >
            Join Room
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-2">
          Room: {room.id}
        </h1>

        <div className="text-lg font-semibold mb-6">
          Pot: {room.pot} credits
        </div>

        <h2 className="text-lg font-semibold mb-3">
          Players
        </h2>

        <ul className="space-y-3">
          {room.players.map((player) => (
            <li
              key={player.name}
              className="bg-gray-800 p-4 rounded-lg shadow"
            >
              <div className="flex justify-between mb-3">
                <span className="font-medium">{player.name}</span>

                <span className="text-green-400">
                  {player.credits} credits
                </span>
              </div>

              <div className="flex gap-2">
                {/* Add to pot */}
                <button
                  onClick={async () => {
                    const res = await fetch("/api/room/add-to-pot", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({
                        roomId: room.id,
                        playerName: player.name,
                        amount: 1,
                      }),
                    });

                    const data = await res.json();
                    setRoom(data);
                  }}
                  className="text-sm bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded"
                >
                  +1 to Pot
                </button>

                {/* Win pot */}
                <button
                  onClick={async () => {
                    const res = await fetch("/api/room/award-pot", {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                      },
                      body: JSON.stringify({
                        roomId: room.id,
                        winnerName: player.name,
                      }),
                    });

                    const data = await res.json();
                    setRoom(data);
                  }}
                  className="text-sm bg-green-600 hover:bg-green-700 px-3 py-1 rounded"
                >
                  Win Pot
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}