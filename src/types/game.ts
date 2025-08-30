export const Games = {
  UNO: 'uno',
  GENERALA: 'generala',
  TRUCO: 'truco',
  CHINCHON: 'chinchon',
  ESCOBA: 'escoba'
} as const;

export type Games = typeof Games[keyof typeof Games];

export interface User {
  userID: string;
  nombre: string;
  game: Games | null;
  socketID: string;
  roomID: string | null;
  status: 'connected' | 'disconnected' | 'playing';
}

export interface Room {
  roomID: string;
  name: string;
  game: Games;
  users: User[];
  maxUsers: number;
  status: 'waiting' | 'playing' | 'finished';
  createdAt: Date;
}

export interface GameState {
  currentPlayer: string;
  players: User[];
  gameData: any; // Will be specific to each game
  status: 'waiting' | 'active' | 'finished';
}

export interface SocketEvents {
  // Client to Server
  user_connected: (data: Omit<User, 'status'>) => void;
  create_room: (data: { game: Games; name: string; userID: string }) => void;
  join_room: (data: { userID: string; roomID: string }) => void;
  leave_room: (data: { userID: string; roomID: string }) => void;
  mensaje: (message: string) => void;
  
  // Server to Client
  user_connected_response: (data: { success: boolean; user: User }) => void;
  room_created: (data: { success: boolean; room: Room }) => void;
  room_joined: (data: { success: boolean; room: Room }) => void;
  room_left: (data: { success: boolean; message: string }) => void;
  room_update: (data: { room: Room }) => void;
  game_update: (data: { gameState: GameState }) => void;
  error: (data: { message: string }) => void;
}
