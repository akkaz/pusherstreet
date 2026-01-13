const mongoose = require('mongoose');

const gameResultSchema = new mongoose.Schema({
  player_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Player',
    required: true
  },
  player_name: {
    type: String,
    required: true
  },
  marocchino: {
    type: Number,
    default: 0,
    min: 0,
    max: 10,
    comment: 'Panetti di Fumo Marocchino (max 10)'
  },
  funghetti: {
    type: Number,
    default: 0,
    min: 0,
    max: 6,
    comment: 'Funghetti Allucinogeni (max 6)'
  },
  erba: {
    type: Number,
    default: 0,
    min: 0,
    max: 6,
    comment: 'Sacchetti di Erba (max 6)'
  },
  charas: {
    type: Number,
    default: 0,
    min: 0,
    max: 6,
    comment: 'Pedine di Charas (max 6) - necessarie almeno 2 per vincere'
  },
  money: {
    type: Number,
    required: true,
    default: 0,
    comment: 'Soldi in € posseduti alla fine'
  },
  position: {
    type: Number,
    required: true
  },
  winner: {
    type: Boolean,
    default: false,
    comment: 'True se ha vinto (passato dal VIA con almeno 2 Charas)'
  },
  totalWealth: {
    type: Number,
    default: 0,
    comment: 'Patrimonio totale (soldi + valore sostanze). Usato per vittorie per ricchezza'
  }
});

const gameSchema = new mongoose.Schema({
  date: {
    type: Date,
    default: Date.now
  },
  notes: {
    type: String,
    default: ''
  },
  victoryType: {
    type: String,
    enum: ['normal', 'wealth'],
    default: 'normal',
    comment: 'Tipo di vittoria: normal (>=2 Charas) o wealth (partita interrotta, vince il più ricco)'
  },
  results: [gameResultSchema]
});

module.exports = mongoose.model('Game', gameSchema);
