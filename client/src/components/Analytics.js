import React from 'react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Analytics.css';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d'];

function Analytics({ leaderboard, games }) {
  // Prepare data for total points chart
  const pointsData = leaderboard.slice(0, 10).map(player => ({
    name: player.name,
    points: player.total_points,
    wins: player.wins
  }));

  // Prepare data for wins pie chart
  const winsData = leaderboard
    .filter(player => player.wins > 0)
    .map(player => ({
      name: player.name,
      value: player.wins
    }));

  // Prepare data for games over time
  const gamesOverTime = games
    .slice(0, 20)
    .reverse()
    .map((game, index) => ({
      game: `Game ${index + 1}`,
      date: new Date(game.date).toLocaleDateString(),
      players: game.player_count
    }));

  // Calculate some statistics
  const totalGames = games.length;
  const totalPlayers = leaderboard.length;
  const avgPlayersPerGame = games.length > 0 
    ? (games.reduce((sum, game) => sum + game.player_count, 0) / games.length).toFixed(1)
    : 0;

  return (
    <div className="analytics">
      <h2>📊 Analytics</h2>
      
      <div className="stats-overview">
        <div className="stat-card">
          <h3>{totalGames}</h3>
          <p>Total Games</p>
        </div>
        <div className="stat-card">
          <h3>{totalPlayers}</h3>
          <p>Total Players</p>
        </div>
        <div className="stat-card">
          <h3>{avgPlayersPerGame}</h3>
          <p>Avg Players/Game</p>
        </div>
      </div>

      {leaderboard.length > 0 ? (
        <>
          <div className="chart-container">
            <h3>Total Points by Player (Top 10)</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={pointsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="points" fill="#8884d8" />
                <Bar dataKey="wins" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {winsData.length > 0 && (
            <div className="chart-container">
              <h3>Win Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={winsData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {winsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          {gamesOverTime.length > 0 && (
            <div className="chart-container">
              <h3>Games Over Time (Last 20)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={gamesOverTime}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="game" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="players" stroke="#8884d8" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </>
      ) : (
        <p className="empty-message">No data available yet. Play some games to see analytics!</p>
      )}
    </div>
  );
}

export default Analytics;
