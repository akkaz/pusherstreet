import React, { useState } from 'react';
import axios from 'axios';
import './NewGameForm.css';

function NewGameForm({ players, onGameAdded }) {
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const [playerResults, setPlayerResults] = useState({});
  const [gameDate, setGameDate] = useState(new Date().toISOString().slice(0, 16));
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handlePlayerToggle = (playerId) => {
    if (selectedPlayers.includes(playerId)) {
      setSelectedPlayers(selectedPlayers.filter(id => id !== playerId));
      const newResults = { ...playerResults };
      delete newResults[playerId];
      setPlayerResults(newResults);
    } else {
      setSelectedPlayers([...selectedPlayers, playerId]);
      setPlayerResults({
        ...playerResults,
        [playerId]: { points: 0, money: 0 }
      });
    }
  };

  const handleResultChange = (playerId, field, value) => {
    setPlayerResults({
      ...playerResults,
      [playerId]: {
        ...playerResults[playerId],
        [field]: parseInt(value) || 0
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (selectedPlayers.length === 0) {
      setError('Please select at least one player');
      return;
    }

    // Prepare results
    const results = selectedPlayers.map(playerId => ({
      player_id: playerId,
      points: playerResults[playerId]?.points || 0,
      money: playerResults[playerId]?.money || 0
    }));

    try {
      await axios.post('/api/games', {
        date: gameDate,
        notes,
        results
      });
      
      setSuccess('Game recorded successfully!');
      setSelectedPlayers([]);
      setPlayerResults({});
      setNotes('');
      setGameDate(new Date().toISOString().slice(0, 16));
      
      setTimeout(() => {
        onGameAdded();
      }, 500);
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to record game');
    }
  };

  return (
    <div className="new-game-form">
      <h2>➕ Record New Game</h2>
      
      {players.length === 0 ? (
        <div className="warning-box">
          <p>No players available. Please add players first!</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">{success}</div>}

          <div className="form-group">
            <label>Game Date & Time</label>
            <input
              type="datetime-local"
              value={gameDate}
              onChange={(e) => setGameDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Notes (optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any notes about this game..."
              rows="3"
            />
          </div>

          <div className="form-group">
            <label>Select Players</label>
            <div className="players-selection">
              {players.map(player => (
                <div key={player.id} className="player-checkbox">
                  <input
                    type="checkbox"
                    id={`player-${player.id}`}
                    checked={selectedPlayers.includes(player.id)}
                    onChange={() => handlePlayerToggle(player.id)}
                  />
                  <label htmlFor={`player-${player.id}`}>{player.name}</label>
                </div>
              ))}
            </div>
          </div>

          {selectedPlayers.length > 0 && (
            <div className="form-group">
              <label>Player Results</label>
              <div className="results-input">
                {selectedPlayers.map(playerId => {
                  const player = players.find(p => p.id === playerId);
                  return (
                    <div key={playerId} className="player-result">
                      <div className="player-result-name">{player.name}</div>
                      <div className="player-result-inputs">
                        <div className="input-field">
                          <label>Points</label>
                          <input
                            type="number"
                            value={playerResults[playerId]?.points || 0}
                            onChange={(e) => handleResultChange(playerId, 'points', e.target.value)}
                            min="0"
                          />
                        </div>
                        <div className="input-field">
                          <label>Money</label>
                          <input
                            type="number"
                            value={playerResults[playerId]?.money || 0}
                            onChange={(e) => handleResultChange(playerId, 'money', e.target.value)}
                            min="0"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <button type="submit" className="submit-btn">
            Record Game
          </button>
        </form>
      )}
    </div>
  );
}

export default NewGameForm;
