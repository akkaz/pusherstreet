const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/database');
const Player = require('./models/Player');
const Game = require('./models/Game');
const { calculateTotalWealth, VICTORY_TYPES } = require('./shared/constants');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

app.use(cors());
app.use(express.json());

// Players routes
app.get('/api/players', async (req, res) => {
  try {
    const players = await Player.find().sort({ name: 1 });
    res.json(players);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/players', async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'Name is required' });
    }
    const player = await Player.create({ name: name.trim() });
    res.json(player);
  } catch (error) {
    if (error.code === 11000) {
      res.status(400).json({ error: 'Player name already exists' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

app.delete('/api/players/:id', async (req, res) => {
  try {
    await Player.findByIdAndDelete(req.params.id);
    // Also delete all games with this player
    await Game.updateMany(
      { 'results.player_id': req.params.id },
      { $pull: { results: { player_id: req.params.id } } }
    );
    res.json({ message: 'Player deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Games routes
app.get('/api/games', async (req, res) => {
  try {
    const games = await Game.find().sort({ date: -1 });
    
    // Transform games to include player_count, winner, and victory type
    const gamesWithInfo = games.map(game => {
      const winner = game.results.find(r => r.position === 1);
      return {
        _id: game._id,
        id: game._id,
        date: game.date,
        notes: game.notes,
        victoryType: game.victoryType || 'normal',
        player_count: game.results.length,
        winner: winner ? winner.player_name : null
      };
    });
    
    res.json(gamesWithInfo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/games/:id', async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);
    if (!game) {
      return res.status(404).json({ error: 'Game not found' });
    }
    res.json(game);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/games', async (req, res) => {
  try {
    const { date, notes, results, victoryType = 'normal' } = req.body;
    
    if (!results || results.length === 0) {
      return res.status(400).json({ error: 'At least one game result is required' });
    }

    // Calculate total wealth for each player
    const resultsWithWealth = results.map(result => ({
      ...result,
      totalWealth: calculateTotalWealth(result)
    }));

    // Sort results based on victory type
    let sortedResults;
    if (victoryType === VICTORY_TYPES.WEALTH) {
      // Wealth victory: sort by total wealth (descending)
      sortedResults = [...resultsWithWealth].sort((a, b) => b.totalWealth - a.totalWealth);
    } else {
      // Normal victory: sort by charas (winners with >= 2 first, then by charas count)
      sortedResults = [...resultsWithWealth].sort((a, b) => {
        const aHasWon = (a.charas || 0) >= 2;
        const bHasWon = (b.charas || 0) >= 2;
        
        if (aHasWon && !bHasWon) return -1;
        if (!aHasWon && bHasWon) return 1;
        
        // If both won or both didn't win, sort by charas
        return (b.charas || 0) - (a.charas || 0);
      });
    }
    
    // Get player names and add positions
    const resultsWithNames = await Promise.all(
      sortedResults.map(async (result, index) => {
        const player = await Player.findById(result.player_id);
        const hasWon = victoryType === VICTORY_TYPES.WEALTH 
          ? index === 0 // Winner is the richest
          : (result.charas || 0) >= 2 && index === 0; // Winner has >= 2 charas and is first
        
        return {
          player_id: result.player_id,
          player_name: player ? player.name : 'Unknown',
          marocchino: result.marocchino || 0,
          funghetti: result.funghetti || 0,
          erba: result.erba || 0,
          charas: result.charas || 0,
          money: result.money || 0,
          totalWealth: result.totalWealth,
          position: index + 1,
          winner: hasWon
        };
      })
    );

    const game = await Game.create({
      date: date || new Date(),
      notes: notes || '',
      victoryType: victoryType,
      results: resultsWithNames
    });
    
    res.json({ id: game._id, message: 'Game created successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/games/:id', async (req, res) => {
  try {
    await Game.findByIdAndDelete(req.params.id);
    res.json({ message: 'Game deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Leaderboard route
app.get('/api/leaderboard', async (req, res) => {
  try {
    const games = await Game.find();
    const players = await Player.find();
    
    // Calculate leaderboard stats
    const leaderboardMap = {};
    
    players.forEach(player => {
      leaderboardMap[player._id] = {
        id: player._id,
        name: player.name,
        games_played: 0,
        total_marocchino: 0,
        total_funghetti: 0,
        total_erba: 0,
        total_charas: 0,
        wins: 0,
        best_money: 0,
        total_money: 0,
        game_count_for_avg: 0
      };
    });
    
    games.forEach(game => {
      game.results.forEach(result => {
        const playerId = result.player_id.toString();
        if (leaderboardMap[playerId]) {
          leaderboardMap[playerId].games_played++;
          leaderboardMap[playerId].total_marocchino += result.marocchino || 0;
          leaderboardMap[playerId].total_funghetti += result.funghetti || 0;
          leaderboardMap[playerId].total_erba += result.erba || 0;
          leaderboardMap[playerId].total_charas += result.charas || 0;
          leaderboardMap[playerId].total_money += result.money || 0;
          leaderboardMap[playerId].game_count_for_avg++;
          if (result.winner || result.position === 1) {
            leaderboardMap[playerId].wins++;
          }
          if (result.money > leaderboardMap[playerId].best_money) {
            leaderboardMap[playerId].best_money = result.money;
          }
        }
      });
    });
    
    // Convert to array and calculate averages
    const leaderboard = Object.values(leaderboardMap)
      .filter(player => player.games_played > 0)
      .map(player => ({
        ...player,
        avg_marocchino: player.game_count_for_avg > 0 ? player.total_marocchino / player.game_count_for_avg : 0,
        avg_funghetti: player.game_count_for_avg > 0 ? player.total_funghetti / player.game_count_for_avg : 0,
        avg_erba: player.game_count_for_avg > 0 ? player.total_erba / player.game_count_for_avg : 0,
        avg_charas: player.game_count_for_avg > 0 ? player.total_charas / player.game_count_for_avg : 0,
        avg_money: player.game_count_for_avg > 0 ? player.total_money / player.game_count_for_avg : 0
      }))
      .sort((a, b) => b.wins - a.wins || b.total_charas - a.total_charas); // Sort by wins first, then charas
    
    res.json(leaderboard);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Player stats route
app.get('/api/players/:id/stats', async (req, res) => {
  try {
    const games = await Game.find({ 'results.player_id': req.params.id }).sort({ date: -1 });
    
    const stats = games.map(game => {
      const result = game.results.find(r => r.player_id.toString() === req.params.id);
      return {
        date: game.date,
        charas: result.charas || result.points || 0,
        money: result.money,
        position: result.position
      };
    });
    
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
