const { z } = require('zod');
const Watchlist = require('../models/Watchlist');
const asyncHandler = require('../utils/asyncHandler');

const addSchema = z.object({
  symbol: z
    .string()
    .trim()
    .min(1, 'Symbol is required')
    .max(15)
    .regex(/^[\^A-Za-z0-9][A-Za-z0-9.\-]*$/, 'Invalid symbol'),
  name: z.string().trim().max(120).optional(),
  note: z.string().trim().max(280).optional(),
});

// GET /api/watchlist — the authed user's saved tickers, newest first.
const list = asyncHandler(async (req, res) => {
  const items = await Watchlist.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ count: items.length, items: items.map((i) => i.toPublicJSON()) });
});

// POST /api/watchlist — add (idempotent upsert; updates name/note if present).
const add = asyncHandler(async (req, res) => {
  const { symbol, name, note } = addSchema.parse(req.body);
  const set = {};
  if (name !== undefined) set.name = name;
  if (note !== undefined) set.note = note;

  const item = await Watchlist.findOneAndUpdate(
    { user: req.user._id, symbol: symbol.toUpperCase() },
    { $set: set, $setOnInsert: { user: req.user._id, symbol: symbol.toUpperCase() } },
    { new: true, upsert: true, setDefaultsOnInsert: true }
  );
  res.status(201).json({ item: item.toPublicJSON() });
});

// DELETE /api/watchlist/:symbol — remove one ticker.
const remove = asyncHandler(async (req, res) => {
  const symbol = String(req.params.symbol || '').toUpperCase();
  const result = await Watchlist.deleteOne({ user: req.user._id, symbol });
  res.json({ removed: result.deletedCount > 0, symbol });
});

module.exports = { list, add, remove };
