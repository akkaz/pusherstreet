require('dotenv').config();
const mongoose = require('mongoose');
const Player = require('../models/Player');
const Game = require('../models/Game');
const { calculateTotalWealth } = require('../shared/constants');

// Database connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

// Seed data
const players = [
  { name: 'akkaz' },
  { name: 'ethan' },
  { name: 'maicko' },
  { name: 'giomario' },
  { name: 'arri' }
];

// Helper function to generate random game data
const generateRandomGames = (playerIds, playerNames, numGames = 20) => {
  const games = [];
  const now = new Date();

  for (let i = 0; i < numGames; i++) {
    // Random date within the last 60 days
    const daysAgo = Math.floor(Math.random() * 60);
    const gameDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
    
    // Random number of players (2-5)
    const numPlayers = Math.floor(Math.random() * 4) + 2;
    
    // Randomly select players for this game
    const shuffled = [...playerIds].sort(() => Math.random() - 0.5);
    const selectedPlayerIds = shuffled.slice(0, numPlayers);
    
    // Generate results for each player
    const results = selectedPlayerIds.map((playerId, index) => {
      const playerIndex = playerIds.indexOf(playerId);
      const playerName = playerNames[playerIndex];
      
      // Generate realistic quantities based on rules:
      // Marocchino: 0-10 (max 10), Funghetti: 0-6, Erba: 0-6, Charas: 0-6
      // Winner needs at least 2 Charas
      const marocchino = Math.floor(Math.random() * 11); // 0-10
      const funghetti = Math.floor(Math.random() * 7);   // 0-6
      const erba = Math.floor(Math.random() * 7);        // 0-6
      const charas = Math.floor(Math.random() * 7);      // 0-6
      
      // Money range 500-5000€ (more realistic)
      const money = Math.floor(Math.random() * 4500) + 500;
      
      return {
        player_id: playerId,
        player_name: playerName,
        marocchino,
        funghetti,
        erba,
        charas,
        money,
        position: 0,
        winner: false
      };
    });
    
    // Sort by charas descending - winner must have at least 2 charas
    results.sort((a, b) => {
      const aHasWon = a.charas >= 2;
      const bHasWon = b.charas >= 2;
      
      if (aHasWon && !bHasWon) return -1;
      if (!aHasWon && bHasWon) return 1;
      
      return b.charas - a.charas;
    });
    
    // Decide randomly if it's a wealth victory (30% chance)
    const isWealthVictory = Math.random() < 0.3;
    const victoryType = isWealthVictory ? 'wealth' : 'normal';
    
    // Calculate total wealth for each player
    results.forEach(result => {
      result.totalWealth = calculateTotalWealth(result);
    });
    
    // Sort based on victory type
    if (isWealthVictory) {
      results.sort((a, b) => b.totalWealth - a.totalWealth);
    } else {
      results.sort((a, b) => {
        const aHasWon = a.charas >= 2;
        const bHasWon = b.charas >= 2;
        
        if (aHasWon && !bHasWon) return -1;
        if (!aHasWon && bHasWon) return 1;
        
        return b.charas - a.charas;
      });
    }
    
    results.forEach((result, index) => {
      result.position = index + 1;
      result.winner = index === 0;
    });
    
    // Generate some interesting notes for certain games (in Italian)
    const notes = [
      '',
      '',
      '',
      'Partita incredibile!',
      'Tutti hanno giocato bene',
      'Vittoria schiacciante',
      'Partita tiratissima',
      'Record di Charas!',
      'Partita di rivincita',
      'Arrestato dalla polizia!',
      'Poliziotto corrotto ci ha salvato',
      'Bombetta pescata al momento giusto',
      'Partita interrotta per mancanza di tempo',
      'Vince il più ricco!'
    ];
    
    games.push({
      date: gameDate,
      victoryType: victoryType,
      notes: notes[Math.floor(Math.random() * notes.length)],
      results
    });
  }
  
  // Sort games by date (most recent first)
  return games.sort((a, b) => b.date - a.date);
};

// Main seeding function
const seedDatabase = async () => {
  try {
    await connectDB();
    
    console.log('🗑️  Clearing existing data...');
    await Player.deleteMany({});
    await Game.deleteMany({});
    console.log('✅ Existing data cleared');
    
    console.log('👥 Creating players...');
    const createdPlayers = await Player.insertMany(players);
    console.log(`✅ Created ${createdPlayers.length} players`);
    
    // Extract player IDs and names
    const playerIds = createdPlayers.map(p => p._id);
    const playerNames = createdPlayers.map(p => p.name);
    
    console.log('🎮 Generating random games...');
    const games = generateRandomGames(playerIds, playerNames, 25);
    
    console.log('💾 Saving games to database...');
    await Game.insertMany(games);
    console.log(`✅ Created ${games.length} games with random results`);
    
    console.log('\n📊 Database Seeding Summary:');
    console.log(`   Players: ${createdPlayers.length}`);
    console.log(`   Games: ${games.length}`);
    console.log('\n🎉 Database seeding completed successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeder
seedDatabase();
