export type Player = {
  name: string
  credits: number
}

export type GameRoom = {
  id: string
  players: Player[]
  startingCredits: number
  createdAt: number
  pot: number
}

// Global singleton Map to survive dev reloads
const globalForRooms = globalThis as unknown as {
  rooms?: Map<string, GameRoom>
}

export const rooms: Map<string, GameRoom> =
  globalForRooms.rooms ?? new Map()

if (!globalForRooms.rooms) {
  globalForRooms.rooms = rooms
}
