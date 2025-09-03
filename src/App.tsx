import React from 'react';
import { SocketProvider } from './contexts/SocketContext';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage.tsx';
import GamePage from './pages/GamePage.tsx';
import LobbyPage from './pages/LobbyPage.tsx';
import './App.css';
import { useConnectUser } from './hooks/useConnectUser.ts';

function App() {

  
  return (
    <SocketProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-criollo-50 to-mate-100">

          <ConnectedUser />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/lobby" element={<LobbyPage />} />
            <Route path="/game/:roomId" element={<GamePage />} />
          </Routes>
        </div>
      </Router>
    </SocketProvider>
  );
}

const ConnectedUser = () => {
  useConnectUser();
  return (<></>)
}


export default App;
