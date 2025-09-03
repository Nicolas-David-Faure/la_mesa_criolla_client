import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSocket } from '../contexts/SocketContext';
import { Games, type Room } from '../types/game';
import { Plus, Users, Gamepad2, Clock, ArrowLeft } from 'lucide-react';

const LobbyPage: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, createRoom, joinRoom, isConnected } = useSocket();


  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [roomName, setRoomName] = useState('');
  const [selectedGame, setSelectedGame] = useState<Games>(Games.UNO);
  const [roomCode, setRoomCode] = useState('');
  const [availableRooms, setAvailableRooms] = useState<Room[]>([]);


  console.log('USUARIO LOBBY',currentUser);


  // Mock data for available rooms (in real app, this would come from the server)
  useEffect(() => {
    const mockRooms: Room[] = [
      {
        roomID: 'room_1',
        name: 'Sala Familiar',
        game: Games.UNO,
        users: [
          { userID: 'user_1', nombre: 'Juan', game: Games.UNO, socketID: 'socket_1', roomID: 'room_1', status: 'connected' },
          { userID: 'user_2', nombre: 'María', game: Games.UNO, socketID: 'socket_2', roomID: 'room_1', status: 'connected' }
        ],
        maxUsers: 6,
        status: 'waiting',
        createdAt: new Date()
      },
      {
        roomID: 'room_2',
        name: 'Generala Champions',
        game: Games.GENERALA,
        users: [
          { userID: 'user_3', nombre: 'Carlos', game: Games.GENERALA, socketID: 'socket_3', roomID: 'room_2', status: 'connected' }
        ],
        maxUsers: 4,
        status: 'waiting',
        createdAt: new Date()
      }
    ];
    setAvailableRooms(mockRooms);
  }, []);

  const handleCreateRoom = () => {
    if (!roomName.trim()) return;
    
    createRoom(selectedGame, roomName.trim());
    setShowCreateRoom(false);
    setRoomName('');
  };

  const handleJoinRoom = (roomID: string) => {
    joinRoom(roomID);
  };

  const handleJoinByCode = () => {
    if (!roomCode.trim()) return;
    joinRoom(roomCode.trim());
    setRoomCode('');
  };

  const getGameIcon = (game: Games) => {
    switch (game) {
      case Games.UNO:
        return <Gamepad2 className="w-5 h-5 text-blue-600" />;
      case Games.GENERALA:
        return <Gamepad2 className="w-5 h-5 text-yellow-600" />;
      case Games.TRUCO:
        return <Gamepad2 className="w-5 h-5 text-green-600" />;
      case Games.CHINCHON:
        return <Gamepad2 className="w-5 h-5 text-red-600" />;
      default:
        return <Gamepad2 className="w-5 h-5 text-gray-600" />;
    }
  };

  const getGameName = (game: Games) => {
    switch (game) {
      case Games.UNO:
        return 'Uno';
      case Games.GENERALA:
        return 'Generala';
      case Games.TRUCO:
        return 'Truco';
      case Games.CHINCHON:
        return 'Chinchón';
      default:
        return 'Desconocido';
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Usuario no conectado
          </h2>
          <button
            onClick={() => navigate('/')}
            className="btn-primary"
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate('/')}
              className="flex items-center text-mate-600 hover:text-mate-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Volver
            </button>
            
            <div className="text-center">
              <h1 className="text-2xl font-bold text-criollo-800">
                🎮 Lobby de Juegos
              </h1>
              <p className="text-sm text-mate-600">
                Bienvenido, {currentUser.nombre}!
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
              <span className="text-sm text-mate-600">
                {isConnected ? 'Conectado' : 'Desconectado'}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Create Room */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Crear Nueva Sala
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre de la Sala
                  </label>
                  <input
                    type="text"
                    value={roomName}
                    onChange={(e) => setRoomName(e.target.value)}
                    placeholder="Ej: Sala Familiar"
                    className="input-field"
                    maxLength={30}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo de Juego
                  </label>
                  <select
                    value={selectedGame}
                    onChange={(e) => setSelectedGame(e.target.value as Games)}
                    className="input-field"
                  >
                    <option value={Games.UNO}>Uno</option>
                    <option value={Games.GENERALA}>Generala</option>
                    <option value={Games.TRUCO}>Truco</option>
                    <option value={Games.CHINCHON}>Chinchón</option>
                  </select>
                </div>

                <button
                  onClick={handleCreateRoom}
                  disabled={!roomName.trim()}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Plus className="w-5 h-5 mr-2 inline" />
                  Crear Sala
                </button>
              </div>
            </div>

            {/* Join Room by Code */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Unirse por Código
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Código de Sala
                  </label>
                  <input
                    type="text"
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value)}
                    placeholder="Ej: ABC123"
                    className="input-field"
                    maxLength={10}
                  />
                </div>

                <button
                  onClick={handleJoinByCode}
                  disabled={!roomCode.trim()}
                  className="btn-secondary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Unirse a la Sala
                </button>
              </div>
            </div>
          </div>

          {/* Available Rooms */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Salas Disponibles
            </h2>
            
            {availableRooms.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-mate-600">No hay salas disponibles en este momento</p>
                <p className="text-sm text-mate-500 mt-2">¡Crea una nueva sala para empezar!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {availableRooms.map((room) => (
                  <div key={room.roomID} className="border border-gray-200 rounded-lg p-4 hover:border-criollo-300 transition-colors">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        {getGameIcon(room.game)}
                        <span className="text-sm font-medium text-gray-900">
                          {getGameName(room.game)}
                        </span>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        room.status === 'waiting' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {room.status === 'waiting' ? 'Esperando' : 'Jugando'}
                      </span>
                    </div>
                    
                    <h3 className="font-semibold text-gray-900 mb-2">{room.name}</h3>
                    
                    <div className="flex items-center justify-between text-sm text-mate-600 mb-3">
                      <div className="flex items-center">
                        <Users className="w-4 h-4 mr-1" />
                        {room.users.length}/{room.maxUsers}
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {Math.floor((Date.now() - room.createdAt.getTime()) / 60000)}m
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleJoinRoom(room.roomID)}
                      disabled={room.users.length >= room.maxUsers}
                      className="btn-primary w-full text-sm py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {room.users.length >= room.maxUsers ? 'Sala Llena' : 'Unirse'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default LobbyPage;
