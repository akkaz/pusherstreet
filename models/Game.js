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
  points: {
    type: Number,
    required: true,
    default: 0
  },
  money: {
    type: Number,
    required: true,
    default: 0
  },
  position: {
    type: Number,
    required: true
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
  results: [gameResultSchema]
});

module.exports = mongoose.model('Game', gameSchema);
