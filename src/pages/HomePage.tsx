import React from 'react';

import { Games } from '../types/game';
import { Users } from 'lucide-react';
import { games } from '@/mooks/games';
import { useConnectUser } from '@/hooks/useConnectUser';
const HomePage: React.FC = () => {
  const {
    username,
    selectedGame,
    isConnecting,
    handleConnect,
    setUsername,
    setSelectedGame,
  } = useConnectUser();

  return (
    <div className='min-h-screen flex flex-col'>
      {/* Header */}
      <header className='bg-white/80 backdrop-blur-sm border-b border-gray-200'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6'>
          <div className='flex items-center justify-center'>
            <div className='text-center'>
              <h1 className='text-4xl font-bold text-criollo-800 mb-2'>
                🎮 La Mesa Criolla
              </h1>
              <p className='text-lg text-mate-600'>
                Juegos de mesa argentinos en tiempo real
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className='flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12'>
        <div className='max-w-4xl w-full'>
          {/* Connection Form */}
          <div className='card mb-8'>
            <h2 className='text-2xl font-semibold text-gray-900 mb-6 text-center'>
              Conectarse al Juego
            </h2>

            <div className='space-y-4'>
              <div>
                <label
                  htmlFor='username'
                  className='block text-sm font-medium text-gray-700 mb-2'
                >
                  Tu Nombre
                </label>
                <input
                  type='text'
                  id='username'
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  placeholder='Ingresa tu nombre'
                  className='input-field'
                  maxLength={20}
                />
              </div>

              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Juego Favorito
                </label>
                <select
                  value={selectedGame}
                  onChange={e => setSelectedGame(e.target.value as Games)}
                  className='input-field'
                >
                  {games.map(game => (
                    <option key={game.id} value={game.id}>
                      {game.name}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleConnect}
                disabled={!username.trim() || isConnecting}
                className='btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {isConnecting ? 'Conectando...' : 'Conectarse y Jugar'}
              </button>
            </div>
          </div>

          {/* Game Selection */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            {games.map(game => {
              const IconComponent = game.icon;
              return (
                <div
                  key={game.id}
                  className={`card cursor-pointer transform transition-all duration-300 hover:scale-105 ${
                    selectedGame === game.id ? 'ring-2 ring-criollo-500' : ''
                  }`}
                  onClick={() => setSelectedGame(game.id)}
                >
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-r ${game.color} flex items-center justify-center mb-4 mx-auto`}
                  >
                    <IconComponent className='w-8 h-8 text-white' />
                  </div>

                  <h3 className='text-xl font-semibold text-gray-900 mb-2 text-center'>
                    {game.name}
                  </h3>

                  <p className='text-gray-600 text-center mb-3'>
                    {game.description}
                  </p>

                  <div className='flex items-center justify-center text-sm text-mate-600'>
                    <Users className='w-4 h-4 mr-1' />
                    {game.players} jugadores
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Info */}
          <div className='mt-12 text-center'>
            <p className='text-mate-600 text-sm'>
              🇦🇷 Manteniendo vivos los juegos criollos argentinos
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
