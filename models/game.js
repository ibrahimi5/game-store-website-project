import mongoose from 'mongoose';

const gameSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId, ref: 'User',
    required: true 
  },
  favouritedByUsers: [{
    type: mongoose.Schema.Types.ObjectId, ref: 'User' 
  }]
});

const Game = mongoose.model('Game', gameSchema);

export default Game;