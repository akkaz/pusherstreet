import React, { useState } from 'react';
import axios from 'axios';
import './GameHistory.css';

function GameHistory({ games, onRefresh }) {
  const [expandedGame, setExpandedGame] = useState(null);
  const [gameDetails, setGameDetails] = useState({});

  const handleGameClick = async (gameId) => {
    if (expandedGame === gameId) {
      setExpandedGame(null);
      return;
    }

    if (!gameDetails[gameId]) {
      try {
        const response = await axios.get(`/api/games/${gameId}`);
        setGameDetails({ ...gameDetails, [gameId]: response.data });
      } catch (error) {
        console.error('Error fetching game details:', error);
      }
    }
    setExpandedGame(gameId);
  };

  const handleDeleteGame = async (gameId) => {
    if (window.confirm('Are you sure you want to delete this game?')) {
      try {
        await axios.delete(`/api/games/${gameId}`);
        onRefresh();
      } catch (error) {
        console.error('Error deleting game:', error);
        alert('Failed to delete game');
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="game-history">
      <h2>📜 Game History</h2>
      {games.length === 0 ? (
        <p className="empty-message">No games recorded yet. Start by adding a new game!</p>
      ) : (
        <div className="games-list">
          {games.map((game) => (
            <div key={game.id} className="game-card">
              <div className="game-header" onClick={() => handleGameClick(game.id)}>
                <div className="game-info">
                  <span className="game-date">{formatDate(game.date)}</span>
                  <span className="game-players">{game.player_count} players</span>
                  {game.winner && <span className="game-winner">🏆 {game.winner}</span>}
                </div>
                <button className="expand-btn">
                  {expandedGame === game.id ? '▼' : '▶'}
                </button>
              </div>
              
              {expandedGame === game.id && gameDetails[game.id] && (
                <div className="game-details">
                  {game.notes && (
                    <div className="game-notes">
                      <strong>Notes:</strong> {game.notes}
                    </div>
                  )}
                  <table className="results-table">
                    <thead>
                      <tr>
                        <th>Position</th>
                        <th>Player</th>
                        <th>Points</th>
                        <th>Money</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gameDetails[game.id].results.map((result) => (
                        <tr key={result.id} className={result.position === 1 ? 'winner' : ''}>
                          <td>
                            {result.position === 1 && '🥇'}
                            {result.position === 2 && '🥈'}
                            {result.position === 3 && '🥉'}
                            {result.position > 3 && `#${result.position}`}
                          </td>
                          <td>{result.player_name}</td>
                          <td>{result.points}</td>
                          <td>{result.money}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <button 
                    className="delete-btn" 
                    onClick={() => handleDeleteGame(game.id)}
                  >
                    🗑️ Delete Game
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default GameHistory;
