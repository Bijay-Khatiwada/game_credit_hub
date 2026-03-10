import { NextResponse } from "next/server"
import { rooms } from "@/app/lib/gameStore"

export async function POST() {
  const roomId = Math.random().toString(36).slice(2, 8)

  const room = {
    id: roomId,
    players: [],
    startingCredits: 5,
    pot:0,
    createdAt: Date.now(),
  }

  rooms.set(roomId, room)

  return NextResponse.json(room)
}
