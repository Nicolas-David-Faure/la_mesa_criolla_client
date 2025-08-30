import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSocket } from '../contexts/SocketContext';
import { Games } from '../types/game';
import { Users, Gamepad2, Trophy, Coffee } from 'lucide-react';

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { connect } = useSocket();
  const [username, setUsername] = useState('');
  const [selectedGame, setSelectedGame] = useState<Games>(Games.UNO);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    if (!username.trim()) return;
    
    setIsConnecting(true);
    
    try {
      const userData = {
        userID: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        nombre: username.trim(),
        game: selectedGame,
        socketID: '',
        roomID: null,
      };

      connect(userData);
      
      // Simulate connection delay
      setTimeout(() => {
        setIsConnecting(false);
        navigate('/lobby');
      }, 1000);
      
    } catch (error) {
      console.error('Error connecting:', error);
      setIsConnecting(false);
    }
  };

  const games = [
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

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-criollo-800 mb-2">
                🎮 La Mesa Criolla
              </h1>
              <p className="text-lg text-mate-600">
                Juegos de mesa argentinos en tiempo real
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl w-full">
          {/* Connection Form */}
          <div className="card mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
              Conectarse al Juego
            </h2>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                  Tu Nombre
                </label>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Ingresa tu nombre"
                  className="input-field"
                  maxLength={20}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Juego Favorito
                </label>
                <select
                  value={selectedGame}
                  onChange={(e) => setSelectedGame(e.target.value as Games)}
                  className="input-field"
                >
                  {games.map((game) => (
                    <option key={game.id} value={game.id}>
                      {game.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleConnect}
                disabled={!username.trim() || isConnecting}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isConnecting ? 'Conectando...' : 'Conectarse y Jugar'}
              </button>
            </div>
          </div>

          {/* Game Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {games.map((game) => {
              const IconComponent = game.icon;
              return (
                <div
                  key={game.id}
                  className={`card cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                    selectedGame === game.id ? 'ring-2 ring-criollo-500' : ''
                  }`}
                  onClick={() => setSelectedGame(game.id)}
                >
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${game.color} flex items-center justify-center mb-4 mx-auto`}>
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">
                    {game.name}
                  </h3>
                  
                  <p className="text-gray-600 text-center mb-3">
                    {game.description}
                  </p>
                  
                  <div className="flex items-center justify-center text-sm text-mate-600">
                    <Users className="w-4 h-4 mr-1" />
                    {game.players} jugadores
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Info */}
          <div className="mt-12 text-center">
            <p className="text-mate-600 text-sm">
              🇦🇷 Manteniendo vivos los juegos criollos argentinos
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
