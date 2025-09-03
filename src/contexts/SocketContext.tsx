import React, { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { io } from 'socket.io-client';
import type { Socket } from 'socket.io-client';
import type { User, Room, GameState } from '../types/game';

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  currentUser: User | null;
  currentRoom: Room | null;
  gameState: GameState | null;
  connect: (userData: Omit<User, 'status'>) => void;
  disconnect: () => void;
  createRoom: (game: string, name: string) => void;
  joinRoom: (roomID: string) => void;
  leaveRoom: () => void;
  sendMessage: (message: string) => void;
}

const SocketContext = createContext<SocketContextType | undefined>(undefined);

export const useSocket = () => {
  const context = useContext(SocketContext);
  if (!context) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};

interface SocketProviderProps {
  children: ReactNode;
}

export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [currentRoom, setCurrentRoom] = useState<Room | null>(null);
  const [gameState, setGameState] = useState<GameState | null>(null);

  useEffect(() => {
    // Initialize socket connection
    const newSocket = io('http://localhost:3000', {
      transports: ['websocket'],
      autoConnect: false,
    });
    // console.log('newSocket');
    // Socket event listeners
    newSocket.on('connect', () => {
      setIsConnected(true);
      console.log('Connected to server');
    });

    newSocket.on('disconnect', () => {
      setIsConnected(false);
      console.log('Disconnected from server');
    });

    newSocket.on('user_connected_response', (user: User) => {
   
      if (user.status === "connected") {
        setCurrentUser(user);
        console.log('User connected successfully:', user);
      }
    });

    newSocket.on('room_created', (data: Room) => {
      console.log('Room created response:', data);
   
        setCurrentRoom(data);
        console.log('Room created successfully:', data);
      
    });

    newSocket.on('room_joined', (data: any) => {
      if (data.success) {
        setCurrentRoom(data.room);
        console.log('Joined room successfully:', data.room);
      }
    });

    newSocket.on('room_update', (data: any) => {
      setCurrentRoom(data.room);
      console.log('Room updated:', data.room);
    });

    newSocket.on('game_update', (data: any) => {
      setGameState(data.gameState);
      console.log('Game state updated:', data.gameState);
    });

    newSocket.on('error', (data: any) => {
      console.error('Server error:', data.message);
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, []);

  const connect = (userData: Omit<User, 'status'>) => {

    
    if (socket) {
      socket.connect();

      console.log('Connecting user:', userData);
      socket.emit('user_connected', userData);
    }
  };

  const disconnect = () => {
    if (socket) {
      socket.disconnect();
      setCurrentUser(null);
      setCurrentRoom(null);
      setGameState(null);
    }
  };

  const createRoom = (game: string, name: string) => {
    if (socket && currentUser) {
      socket.emit('create_room', {
        game,
        name,
        userID: currentUser.userID,
      },(response : any) => {

      });
      //Si sale bien, se actualiza el estado de la sala

    }
  };

  const joinRoom = (roomID: string) => {
    if (socket && currentUser) {
      socket.emit('join_room', {
        userID: currentUser.userID,
        roomID,
      });
    }
  };

  const leaveRoom = () => {
    if (socket && currentUser && currentRoom) {
      socket.emit('leave_room', {
        userID: currentUser.userID,
        roomID: currentRoom.roomID,
      });
      setCurrentRoom(null);
      setGameState(null);
    }
  };

  const sendMessage = (message: string) => {
    if (socket) {
      socket.emit('mensaje', message);
    }
  };

  const value: SocketContextType = {
    socket,
    isConnected,
    currentUser,
    gameState,
    currentRoom,
    connect,
    disconnect,
    createRoom,
    joinRoom,
    leaveRoom,
    sendMessage,
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};
