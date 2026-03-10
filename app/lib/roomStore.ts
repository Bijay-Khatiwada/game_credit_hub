export type Player = {
  name: string
  credits: number
}

export type Room = {
  id: string
  players: Player[]
}

// 👇 Persist across hot reloads in dev
const globalForRooms = globalThis as unknown as {
  rooms?: Map<string, Room>
}

export const rooms =
  globalForRooms.rooms ?? new Map<string, Room>()

if (!globalForRooms.rooms) {
  globalForRooms.rooms = rooms
}
