import { NextResponse } from "next/server"
import { rooms } from "@/app/lib/gameStore"

export async function POST(req: Request) {
  const { roomId, winnerName } = await req.json()

  const room = rooms.get(roomId)

  if (!room) {
    return NextResponse.json({ error: "Room not found" }, { status: 404 })
  }

  const winner = room.players.find(p => p.name === winnerName)

  if (!winner) {
    return NextResponse.json({ error: "Winner not found" }, { status: 404 })
  }

  // Give pot to winner
  winner.credits += room.pot

  // Reset pot
  room.pot = 0

  return NextResponse.json(room)
}