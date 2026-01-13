/**
 * Achievement System - Client-side calculation
 * Provides fun badges for player accomplishments
 */

/**
 * Achievement Definitions
 * Each achievement has: id, title, description, icon (emoji), color, rarity, check function
 */
export const ACHIEVEMENTS = {
  // Substance Mastery Achievements
  KING_DI_MAROCCHINO: {
    id: 'king_di_marocchino',
    title: 'King di Marocchino',
    description: 'Termina una partita con 10 Marocchino',
    icon: '👑',
    color: 'orange',
    rarity: 'epic',
    check: (result) => result.marocchino === 10,
  },

  FUNGHI_COLLECTOR: {
    id: 'funghi_collector',
    title: 'Funghi Collector',
    description: 'Raccogli tutti i 6 Funghetti in una partita',
    icon: '🍄',
    color: 'grape',
    rarity: 'rare',
    check: (result) => result.funghetti === 6,
  },

  GREEN_THUMB: {
    id: 'green_thumb',
    title: 'Pollice Verde',
    description: 'Raccogli tutti i 6 sacchetti di Erba',
    icon: '🌿',
    color: 'green',
    rarity: 'rare',
    check: (result) => result.erba === 6,
  },

  CHARAS_CHAMPION: {
    id: 'charas_champion',
    title: 'Charas Champion',
    description: 'Raccogli tutti i 6 Charas in una partita',
    icon: '💎',
    color: 'violet',
    rarity: 'legendary',
    check: (result) => result.charas === 6,
  },

  SUBSTANCE_MASTER: {
    id: 'substance_master',
    title: 'Maestro delle Sostanze',
    description: 'Possiedi almeno 3 di ogni tipo di sostanza',
    icon: '🎯',
    color: 'cyan',
    rarity: 'epic',
    check: (result) =>
      result.marocchino >= 3 &&
      result.funghetti >= 3 &&
      result.erba >= 3 &&
      result.charas >= 3,
  },

  // Wealth Achievements
  MILLIONAIRE: {
    id: 'millionaire',
    title: 'Milionario',
    description: 'Termina una partita con almeno €10,000',
    icon: '💰',
    color: 'yellow',
    rarity: 'epic',
    check: (result) => result.money >= 10000,
  },

  BIG_BOSS: {
    id: 'big_boss',
    title: 'Big Boss',
    description: 'Patrimonio totale superiore a €20,000',
    icon: '🤑',
    color: 'yellow',
    rarity: 'legendary',
    check: (result) => (result.totalWealth || 0) >= 20000,
  },

  // Victory Achievements
  PERFECT_VICTORY: {
    id: 'perfect_victory',
    title: 'Vittoria Perfetta',
    description: 'Vinci con 6 Charas e almeno €15,000',
    icon: '⭐',
    color: 'yellow',
    rarity: 'legendary',
    check: (result) =>
      result.winner &&
      result.charas === 6 &&
      result.money >= 15000,
  },

  WEALTH_VICTORY: {
    id: 'wealth_victory',
    title: 'Ricco Sfondato',
    description: 'Vinci una partita per patrimonio (partita interrotta)',
    icon: '💵',
    color: 'green',
    rarity: 'common',
    check: (result, game) =>
      result.winner && game?.victoryType === 'wealth',
  },

  NORMAL_VICTORY: {
    id: 'normal_victory',
    title: 'Vittoria Classica',
    description: 'Vinci una partita completa (almeno 2 Charas al VIA)',
    icon: '🏆',
    color: 'gold',
    rarity: 'common',
    check: (result, game) =>
      result.winner && game?.victoryType === 'normal',
  },

  // Special Achievements
  MINIMALIST: {
    id: 'minimalist',
    title: 'Minimalista',
    description: 'Vinci con esattamente 2 Charas (il minimo)',
    icon: '🎖️',
    color: 'blue',
    rarity: 'rare',
    check: (result) =>
      result.winner && result.charas === 2,
  },

  BROKE_WINNER: {
    id: 'broke_winner',
    title: 'Povero ma Felice',
    description: 'Vinci una partita con meno di €1,000',
    icon: '🪙',
    color: 'gray',
    rarity: 'rare',
    check: (result) =>
      result.winner && result.money < 1000,
  },
};

/**
 * Calculate achievements earned in a specific game result
 * @param {Object} gameResult - Player's result from a single game
 * @param {Object} game - Game metadata (optional, for victoryType checks)
 * @returns {Array} Array of earned achievement objects
 */
export const calculateGameAchievements = (gameResult, game = {}) => {
  if (!gameResult) return [];

  const earnedAchievements = [];

  Object.values(ACHIEVEMENTS).forEach((achievement) => {
    try {
      if (achievement.check(gameResult, game)) {
        earnedAchievements.push(achievement);
      }
    } catch (error) {
      console.error(`Error checking achievement ${achievement.id}:`, error);
    }
  });

  return earnedAchievements;
};

/**
 * Calculate player-wide substance statistics across all games
 * @param {Array} games - All games the player has participated in
 * @param {string} playerId - ID of the player
 * @returns {Object} Statistics object
 */
export const calculatePlayerSubstances = (games, playerId) => {
  const stats = {
    totalMarocchino: 0,
    totalFunghetti: 0,
    totalErba: 0,
    totalCharas: 0,
    totalMoney: 0,
    totalWealth: 0,
    gamesPlayed: 0,
    avgMarocchino: 0,
    avgFunghetti: 0,
    avgErba: 0,
    avgCharas: 0,
    avgMoney: 0,
    bestMarocchino: 0,
    bestFunghetti: 0,
    bestErba: 0,
    bestCharas: 0,
    bestMoney: 0,
  };

  if (!games || games.length === 0) return stats;

  games.forEach((game) => {
    const playerResult = game.results?.find((r) =>
      r.player_id === playerId || r.player_id?._id === playerId
    );

    if (playerResult) {
      stats.gamesPlayed++;
      stats.totalMarocchino += playerResult.marocchino || 0;
      stats.totalFunghetti += playerResult.funghetti || 0;
      stats.totalErba += playerResult.erba || 0;
      stats.totalCharas += playerResult.charas || 0;
      stats.totalMoney += playerResult.money || 0;
      stats.totalWealth += playerResult.totalWealth || 0;

      stats.bestMarocchino = Math.max(stats.bestMarocchino, playerResult.marocchino || 0);
      stats.bestFunghetti = Math.max(stats.bestFunghetti, playerResult.funghetti || 0);
      stats.bestErba = Math.max(stats.bestErba, playerResult.erba || 0);
      stats.bestCharas = Math.max(stats.bestCharas, playerResult.charas || 0);
      stats.bestMoney = Math.max(stats.bestMoney, playerResult.money || 0);
    }
  });

  if (stats.gamesPlayed > 0) {
    stats.avgMarocchino = Math.round(stats.totalMarocchino / stats.gamesPlayed * 10) / 10;
    stats.avgFunghetti = Math.round(stats.totalFunghetti / stats.gamesPlayed * 10) / 10;
    stats.avgErba = Math.round(stats.totalErba / stats.gamesPlayed * 10) / 10;
    stats.avgCharas = Math.round(stats.totalCharas / stats.gamesPlayed * 10) / 10;
    stats.avgMoney = Math.round(stats.totalMoney / stats.gamesPlayed);
  }

  return stats;
};

/**
 * Calculate all achievements earned by a player across all games
 * @param {Array} games - All games
 * @param {string} playerId - Player ID
 * @returns {Object} Map of achievement_id -> { achievement, count, games }
 */
export const calculatePlayerAchievements = (games, playerId) => {
  const achievementMap = {};

  if (!games || games.length === 0) return achievementMap;

  games.forEach((game) => {
    const playerResult = game.results?.find((r) =>
      r.player_id === playerId || r.player_id?._id === playerId
    );

    if (playerResult) {
      const earnedAchievements = calculateGameAchievements(playerResult, game);

      earnedAchievements.forEach((achievement) => {
        if (!achievementMap[achievement.id]) {
          achievementMap[achievement.id] = {
            achievement,
            count: 0,
            games: [],
          };
        }

        achievementMap[achievement.id].count += 1;
        achievementMap[achievement.id].games.push(game._id);
      });
    }
  });

  return achievementMap;
};

/**
 * Get "Hall of Fame" achievements for leaderboard display
 * Returns the player with the highest value for each substance
 * @param {Array} games - All games
 * @param {Array} players - All players
 * @returns {Object} Hall of fame data
 */
export const calculateHallOfFame = (games, players) => {
  const hallOfFame = {
    kingDiMarocchino: null,      // Player with most total marocchino
    funghiMaster: null,           // Player with most total funghetti
    erbaKing: null,               // Player with most total erba
    charasLegend: null,           // Player with most total charas
    richestPlayer: null,          // Player with highest total wealth
  };

  if (!games || !players || players.length === 0) return hallOfFame;

  const playerStats = players.map((player) => {
    const stats = calculatePlayerSubstances(games, player._id || player.id);
    return {
      player,
      stats,
    };
  });

  // Find kings
  const sortedByMarocchino = [...playerStats].sort((a, b) =>
    b.stats.totalMarocchino - a.stats.totalMarocchino
  );
  if (sortedByMarocchino.length > 0 && sortedByMarocchino[0].stats.totalMarocchino > 0) {
    hallOfFame.kingDiMarocchino = {
      player: sortedByMarocchino[0].player,
      value: sortedByMarocchino[0].stats.totalMarocchino,
    };
  }

  const sortedByFunghetti = [...playerStats].sort((a, b) =>
    b.stats.totalFunghetti - a.stats.totalFunghetti
  );
  if (sortedByFunghetti.length > 0 && sortedByFunghetti[0].stats.totalFunghetti > 0) {
    hallOfFame.funghiMaster = {
      player: sortedByFunghetti[0].player,
      value: sortedByFunghetti[0].stats.totalFunghetti,
    };
  }

  const sortedByErba = [...playerStats].sort((a, b) =>
    b.stats.totalErba - a.stats.totalErba
  );
  if (sortedByErba.length > 0 && sortedByErba[0].stats.totalErba > 0) {
    hallOfFame.erbaKing = {
      player: sortedByErba[0].player,
      value: sortedByErba[0].stats.totalErba,
    };
  }

  const sortedByCharas = [...playerStats].sort((a, b) =>
    b.stats.totalCharas - a.stats.totalCharas
  );
  if (sortedByCharas.length > 0 && sortedByCharas[0].stats.totalCharas > 0) {
    hallOfFame.charasLegend = {
      player: sortedByCharas[0].player,
      value: sortedByCharas[0].stats.totalCharas,
    };
  }

  const sortedByWealth = [...playerStats].sort((a, b) =>
    b.stats.totalWealth - a.stats.totalWealth
  );
  if (sortedByWealth.length > 0 && sortedByWealth[0].stats.totalWealth > 0) {
    hallOfFame.richestPlayer = {
      player: sortedByWealth[0].player,
      value: sortedByWealth[0].stats.totalWealth,
    };
  }

  return hallOfFame;
};

/**
 * Get achievement by ID
 */
export const getAchievement = (achievementId) => {
  return ACHIEVEMENTS[achievementId.toUpperCase()];
};

/**
 * Get all achievement definitions
 */
export const getAllAchievements = () => {
  return Object.values(ACHIEVEMENTS);
};
