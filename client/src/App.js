import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import Leaderboard from './components/Leaderboard';
import GameHistory from './components/GameHistory';
import Analytics from './components/Analytics';
import NewGameForm from './components/NewGameForm';
import PlayerManagement from './components/PlayerManagement';

function App() {
  const [activeTab, setActiveTab] = useState('leaderboard');
  const [players, setPlayers] = useState([]);
  const [games, setGames] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [playersRes, gamesRes, leaderboardRes] = await Promise.all([
        axios.get('/api/players'),
        axios.get('/api/games'),
        axios.get('/api/leaderboard')
      ]);
      setPlayers(playersRes.data);
      setGames(gamesRes.data);
      setLeaderboard(leaderboardRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'leaderboard':
        return <Leaderboard data={leaderboard} />;
      case 'history':
        return <GameHistory games={games} onRefresh={fetchData} />;
      case 'analytics':
        return <Analytics leaderboard={leaderboard} games={games} />;
      case 'newgame':
        return <NewGameForm players={players} onGameAdded={fetchData} />;
      case 'players':
        return <PlayerManagement players={players} onRefresh={fetchData} />;
      default:
        return <Leaderboard data={leaderboard} />;
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎲 Pusher Street Game Tracker</h1>
        <p className="subtitle">Track your games, dominate the leaderboard!</p>
      </header>
      
      <nav className="navigation">
        <button 
          className={activeTab === 'leaderboard' ? 'active' : ''} 
          onClick={() => setActiveTab('leaderboard')}
        >
          🏆 Leaderboard
        </button>
        <button 
          className={activeTab === 'history' ? 'active' : ''} 
          onClick={() => setActiveTab('history')}
        >
          📜 Game History
        </button>
        <button 
          className={activeTab === 'analytics' ? 'active' : ''} 
          onClick={() => setActiveTab('analytics')}
        >
          📊 Analytics
        </button>
        <button 
          className={activeTab === 'newgame' ? 'active' : ''} 
          onClick={() => setActiveTab('newgame')}
        >
          ➕ New Game
        </button>
        <button 
          className={activeTab === 'players' ? 'active' : ''} 
          onClick={() => setActiveTab('players')}
        >
          👥 Players
        </button>
      </nav>

      <main className="content">
        {renderTabContent()}
      </main>

      <footer className="footer">
        <p>Pusher Street Game Tracker © 2026</p>
      </footer>
    </div>
  );
}

export default App;
