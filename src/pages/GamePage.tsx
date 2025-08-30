import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSocket } from '../contexts/SocketContext';
import { Games } from '../types/game';
import { ArrowLeft, Users, MessageCircle, Crown } from 'lucide-react';

const GamePage: React.FC = () => {
  const { roomId: _roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();
  const { currentUser, currentRoom, gameState, leaveRoom, sendMessage, isConnected } = useSocket();
  const [message, setMessage] = useState('');
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    if (!currentUser || !currentRoom) {
      navigate('/lobby');
    }
  }, [currentUser, currentRoom, navigate]);

  const handleSendMessage = () => {
    if (message.trim()) {
      sendMessage(message.trim());
      setMessage('');
    }
  };

  const handleLeaveRoom = () => {
    leaveRoom();
    navigate('/lobby');
  };

  const renderGameBoard = () => {
    if (!currentRoom) return null;

    switch (currentRoom.game) {
      case Games.UNO:
        return <UnoGameBoard />;
      case Games.GENERALA:
        return <GeneralaGameBoard />;
      case Games.TRUCO:
        return <TrucoGameBoard />;
      case Games.CHINCHON:
        return <ChinchonGameBoard />;
      default:
        return <div className="text-center py-8">Juego no implementado aún</div>;
    }
  };

  const renderPlayerList = () => {
    if (!currentRoom) return null;

    return (
      <div className="bg-white rounded-lg p-4 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
          <Users className="w-5 h-5 mr-2" />
          Jugadores ({currentRoom.users.length}/{currentRoom.maxUsers})
        </h3>
        <div className="space-y-2">
          {currentRoom.users.map((user) => (
            <div
              key={user.userID}
              className={`flex items-center justify-between p-2 rounded-lg ${
                user.userID === currentUser?.userID
                  ? 'bg-criollo-100 border border-criollo-200'
                  : 'bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${
                  user.status === 'connected' ? 'bg-green-500' : 'bg-red-500'
                }`}></div>
                <span className="text-sm font-medium text-gray-900">
                  {user.nombre}
                </span>
                {user.userID === currentUser?.userID && (
                  <span className="text-xs bg-criollo-200 text-criollo-800 px-2 py-1 rounded-full">
                    Tú
                  </span>
                )}
              </div>
              {gameState?.currentPlayer === user.userID && (
                <Crown className="w-4 h-4 text-yellow-500" />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderChat = () => {
    return (
      <div className="bg-white rounded-lg p-4 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
          <MessageCircle className="w-5 h-5 mr-2" />
          Chat
        </h3>
        
        <div className="h-48 overflow-y-auto mb-3 p-2 bg-gray-50 rounded border">
          <div className="text-sm text-gray-500 text-center">
            Chat en desarrollo...
          </div>
        </div>
        
        <div className="flex space-x-2">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Escribe un mensaje..."
            className="input-field flex-1 text-sm"
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
          />
          <button
            onClick={handleSendMessage}
            className="btn-primary text-sm px-4 py-2"
          >
            Enviar
          </button>
        </div>
      </div>
    );
  };

  if (!currentUser || !currentRoom) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            Cargando juego...
          </h2>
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
              onClick={handleLeaveRoom}
              className="flex items-center text-mate-600 hover:text-mate-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Salir
            </button>
            
            <div className="text-center">
              <h1 className="text-2xl font-bold text-criollo-800">
                {currentRoom.name}
              </h1>
              <p className="text-sm text-mate-600">
                {currentRoom.game} • {currentRoom.status === 'waiting' ? 'Esperando jugadores' : 'Jugando'}
              </p>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowChat(!showChat)}
                className="text-mate-600 hover:text-mate-800 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </button>
              
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className="text-sm text-mate-600">
                  {isConnected ? 'Conectado' : 'Desconectado'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Game Board */}
            <div className="lg:col-span-3">
              <div className="card min-h-96">
                {renderGameBoard()}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {renderPlayerList()}
              {showChat && renderChat()}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// Placeholder game board components
const UnoGameBoard: React.FC = () => (
  <div className="text-center py-8">
    <h3 className="text-xl font-semibold text-gray-900 mb-4">🎴 Uno</h3>
    <p className="text-mate-600">Tablero de Uno en desarrollo...</p>
  </div>
);

const GeneralaGameBoard: React.FC = () => (
  <div className="text-center py-8">
    <h3 className="text-xl font-semibold text-gray-900 mb-4">🎲 Generala</h3>
    <p className="text-mate-600">Tablero de Generala en desarrollo...</p>
  </div>
);

const TrucoGameBoard: React.FC = () => (
  <div className="text-center py-8">
    <h3 className="text-xl font-semibold text-gray-900 mb-4">☕ Truco</h3>
    <p className="text-mate-600">Tablero de Truco en desarrollo...</p>
  </div>
);

const ChinchonGameBoard: React.FC = () => (
  <div className="text-center py-8">
    <h3 className="text-xl font-semibold text-gray-900 mb-4">🃏 Chinchón</h3>
    <p className="text-mate-600">Tablero de Chinchón en desarrollo...</p>
  </div>
);

export default GamePage;
