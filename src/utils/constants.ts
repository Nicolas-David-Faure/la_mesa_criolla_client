// Application Constants
export const APP_CONFIG = {
  NAME: 'La Mesa Criolla',
  VERSION: '1.0.0',
  DESCRIPTION: 'Juegos de mesa criollos argentinos en tiempo real',
} as const;

// Server Configuration
export const SERVER_CONFIG = {
  URL: import.meta.env.VITE_SERVER_URL || 'http://localhost:3000',
  TIMEOUT: 5000,
  RECONNECTION_ATTEMPTS: 5,
} as const;

// Game Configuration
export const GAME_CONFIG = {
  MAX_PLAYERS: {
    UNO: 10,
    GENERALA: 6,
    TRUCO: 6,
    CHINCHON: 8,
    ESCOBA: 4,
  },
  MIN_PLAYERS: {
    UNO: 2,
    GENERALA: 2,
    TRUCO: 2,
    CHINCHON: 2,
    ESCOBA: 2,
  },
} as const;

// UI Configuration
export const UI_CONFIG = {
  ANIMATION_DURATION: 300,
  DEBOUNCE_DELAY: 300,
  MAX_USERNAME_LENGTH: 20,
  MAX_ROOM_NAME_LENGTH: 30,
  MAX_MESSAGE_LENGTH: 200,
} as const;

// Local Storage Keys
export const STORAGE_KEYS = {
  USER_PREFERENCES: 'la_mesa_criolla_user_prefs',
  GAME_HISTORY: 'la_mesa_criolla_game_history',
  THEME: 'la_mesa_criolla_theme',
} as const;
