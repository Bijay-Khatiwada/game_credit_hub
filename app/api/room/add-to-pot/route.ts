import { NextResponse } from "next/server"
import { rooms } from "@/app/lib/gameStore"

export async function POST(req: Request) {
  const { roomId, playerName, amount } = await req.json()

  const room = rooms.get(roomId)

  if (!room) {
    return NextResponse.json({ error: "Room not found" }, { status: 404 })
  }

  const player = room.players.find(p => p.name === playerName)

  if (!player) {
    return NextResponse.json({ error: "Player not found" }, { status: 404 })
  }

  if (player.credits < amount) {
    return NextResponse.json({ error: "Not enough credits" }, { status: 400 })
  }

  player.credits -= amount
  room.pot += amount

  return NextResponse.json(room)
}