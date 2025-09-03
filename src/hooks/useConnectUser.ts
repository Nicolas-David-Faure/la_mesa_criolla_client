import { useState , useEffect } from "react";
import { Games, type User } from "@/types/game";
import { useNavigate } from "react-router-dom";
import { useSocket } from "@/contexts/SocketContext";
import { v4 as uuidv4 } from 'uuid';

const generateNewUserId = () => {
  return `user_${uuidv4()}`;
};

export const useConnectUser = () => {
  const navigate = useNavigate();
  const { connect , isConnected , socket} = useSocket();
  // States
  const [username, setUsername] = useState('');
  const [selectedGame, setSelectedGame] = useState<Games>(Games.UNO);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isExistingUser, setIsExistingUser] = useState(false);
  const [ idUser  , setIdUser] = useState<string | null>(null);


  console.log('isConnected', isConnected);
  useEffect(() => {
    const userData =  localStorage.getItem('user');
    // const loginSince = localStorage.getItem('loginSince');

  
    if (userData && socket) {

      socket.connect();
      const user : User = JSON.parse(userData);
      console.log('User data from local storage:', user);
      setUsername(user.nombre);
      setSelectedGame(user.game || Games.UNO);
      setIsExistingUser(true);
      setIdUser(user.userID !== '' ?  user.userID : null);
      connect(user);
    }
  }, [socket]);




  const handleConnect = async () => {
    if (!username.trim()) return;
  
    setIsConnecting(true);
    console.log(idUser)
    try {
      const userData = {
        userID:  idUser ?? generateNewUserId(),
        nombre: username.trim(),
        game: selectedGame,
        socketID: '',
        roomID: null,
      };

      localStorage.setItem('user', JSON.stringify(userData));

      // localStorage.setItem('loginSince', JSON.stringify({
      //   since: new Date().toISOString(),
      //   idUser: userData.userID,
      // }));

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


  return {
    username,
    selectedGame,
    isConnecting,
    handleConnect,
    setUsername,
    setSelectedGame,
    isExistingUser,
  }
}