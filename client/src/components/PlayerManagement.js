import React, { useState } from 'react';
import axios from 'axios';
import './PlayerManagement.css';

function PlayerManagement({ players, onRefresh }) {
  const [newPlayerName, setNewPlayerName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleAddPlayer = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!newPlayerName.trim()) {
      setError('Player name cannot be empty');
      return;
    }

    try {
      await axios.post('/api/players', { name: newPlayerName.trim() });
      setSuccess(`Player "${newPlayerName}" added successfully!`);
      setNewPlayerName('');
      setTimeout(() => {
        onRefresh();
        setSuccess('');
      }, 1000);
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to add player');
    }
  };

  const handleDeletePlayer = async (playerId, playerName) => {
    if (window.confirm(`Are you sure you want to delete ${playerName}? This will remove all their game history!`)) {
      try {
        await axios.delete(`/api/players/${playerId}`);
        onRefresh();
      } catch (error) {
        alert('Failed to delete player');
      }
    }
  };

  return (
    <div className="player-management">
      <h2>👥 Player Management</h2>
      
      <div className="add-player-section">
        <h3>Add New Player</h3>
        <form onSubmit={handleAddPlayer} className="add-player-form">
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}
          
          <div className="input-group">
            <input
              type="text"
              value={newPlayerName}
              onChange={(e) => setNewPlayerName(e.target.value)}
              placeholder="Enter player name"
              maxLength="50"
            />
            <button type="submit">Add Player</button>
          </div>
        </form>
      </div>

      <div className="players-list-section">
        <h3>Current Players ({players.length})</h3>
        {players.length === 0 ? (
          <p className="empty-message">No players yet. Add your first player above!</p>
        ) : (
          <div className="players-grid">
            {players.map(player => (
              <div key={player.id} className="player-card">
                <div className="player-info">
                  <span className="player-name">{player.name}</span>
                  <span className="player-date">
                    Added: {new Date(player.created_at).toLocaleDateString()}
                  </span>
                </div>
                <button
                  className="delete-player-btn"
                  onClick={() => handleDeletePlayer(player.id, player.name)}
                  title="Delete player"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PlayerManagement;
