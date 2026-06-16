const mongoose = require('mongoose');

// One saved ticker per user. Compound unique index prevents duplicates and
// makes "is this in my watchlist?" / removal lookups fast.
const watchlistSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    symbol: { type: String, required: true, uppercase: true, trim: true },
    name: { type: String, trim: true, default: '' },
    note: { type: String, trim: true, default: '', maxlength: 280 },
  },
  { timestamps: true }
);

watchlistSchema.index({ user: 1, symbol: 1 }, { unique: true });

watchlistSchema.methods.toPublicJSON = function toPublicJSON() {
  return {
    symbol: this.symbol,
    name: this.name,
    note: this.note,
    addedAt: this.createdAt,
  };
};

module.exports = mongoose.model('Watchlist', watchlistSchema);
