// Prezzi medi delle sostanze basati sulle regole ufficiali di Pusher's Street
// Calcolati come media dei 6 possibili risultati del dado nelle contrattazioni

const SUBSTANCE_PRICES = {
  marocchino: 500,   // Media di: 200, 300, 400, 500, 700, 900
  funghetti: 1267,   // Media di: 600, 800, 1100, 1400, 1700, 2000
  erba: 1783,        // Media di: 1100, 1400, 1600, 1900, 2200, 2500
  charas: 2517       // Media di: 1600, 1900, 2300, 2700, 3100, 3500
};

// Quantità massime di sostanze trasportabili
const MAX_SUBSTANCES = {
  marocchino: 10,
  funghetti: 6,
  erba: 6,
  charas: 6
};

// Tipi di vittoria
const VICTORY_TYPES = {
  NORMAL: 'normal',      // Vittoria normale: >= 2 Charas al passaggio VIA
  WEALTH: 'wealth'       // Vittoria per patrimonio: partita interrotta, vince il più ricco
};

// Calcola il patrimonio totale di un giocatore
const calculateTotalWealth = (playerResult) => {
  const { marocchino = 0, funghetti = 0, erba = 0, charas = 0, money = 0 } = playerResult;

  return (
    money +
    (marocchino * SUBSTANCE_PRICES.marocchino) +
    (funghetti * SUBSTANCE_PRICES.funghetti) +
    (erba * SUBSTANCE_PRICES.erba) +
    (charas * SUBSTANCE_PRICES.charas)
  );
};

// Determina se un giocatore ha vinto con vittoria normale
const hasNormalVictory = (playerResult) => {
  return (playerResult.charas || 0) >= 2;
};

// CommonJS exports per compatibilità con server.js
module.exports = {
  SUBSTANCE_PRICES,
  MAX_SUBSTANCES,
  VICTORY_TYPES,
  calculateTotalWealth,
  hasNormalVictory,
};
