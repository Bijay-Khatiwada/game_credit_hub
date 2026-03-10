import { NextResponse } from "next/server"
import { rooms } from "@/app/lib/gameStore"

export async function POST(req: Request) {
  const { roomId, name } = await req.json()

  const room = rooms.get(roomId)

  if (!room) {
    return NextResponse.json(
      { error: "Room not found" },
      { status: 404 }
    )
  }

  const alreadyJoined = room.players.find(
    (p) => p.name === name
  )

  if (!alreadyJoined) {
    room.players.push({
      name,
      credits: room.startingCredits,
    })
  }

  return NextResponse.json(room)
}
