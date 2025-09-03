import { Games } from "@/types/game";
import { Coffee, Gamepad2, Trophy, Users } from "lucide-react";

export const games = [
  {
    id: Games.UNO,
    name: 'Uno',
    description: 'El clásico juego de cartas para toda la familia',
    icon: Gamepad2,
    color: 'from-blue-500 to-purple-600',
    players: '2-10'
  },
  {
    id: Games.GENERALA,
    name: 'Generala',
    description: 'Juego de dados argentino tradicional',
    icon: Trophy,
    color: 'from-yellow-500 to-orange-600',
    players: '2-6'
  },
  {
    id: Games.TRUCO,
    name: 'Truco',
    description: 'El juego de cartas más argentino',
    icon: Coffee,
    color: 'from-green-500 to-teal-600',
    players: '2-6'
  },
  {
    id: Games.CHINCHON,
    name: 'Chinchón',
    description: 'Juego de cartas de origen español',
    icon: Users,
    color: 'from-red-500 to-pink-600',
    players: '2-8'
  }
];