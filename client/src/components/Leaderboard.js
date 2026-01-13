import React from 'react';
import './Leaderboard.css';

function Leaderboard({ data }) {
  return (
    <div className="leaderboard">
      <h2>🏆 Leaderboard</h2>
      {data.length === 0 ? (
        <p className="empty-message">No games played yet. Add players and record your first game!</p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player</th>
                <th>Total Points</th>
                <th>Games Played</th>
                <th>Wins</th>
                <th>Avg Points</th>
                <th>Best Money</th>
                <th>Avg Money</th>
              </tr>
            </thead>
            <tbody>
              {data.map((player, index) => (
                <tr key={player.id} className={index < 3 ? `rank-${index + 1}` : ''}>
                  <td className="rank">
                    {index === 0 && '🥇'}
                    {index === 1 && '🥈'}
                    {index === 2 && '🥉'}
                    {index > 2 && `#${index + 1}`}
                  </td>
                  <td className="player-name">{player.name}</td>
                  <td className="highlight">{player.total_points}</td>
                  <td>{player.games_played}</td>
                  <td>{player.wins}</td>
                  <td>{player.avg_points ? player.avg_points.toFixed(1) : '0'}</td>
                  <td>{player.best_money || 0}</td>
                  <td>{player.avg_money ? player.avg_money.toFixed(1) : '0'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Leaderboard;
