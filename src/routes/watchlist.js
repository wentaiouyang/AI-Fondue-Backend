const express = require('express');
const { list, add, remove } = require('../controllers/watchlistController');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

// All watchlist routes require a logged-in user.
router.use(requireAuth);

router.get('/', list);
router.post('/', add);
router.delete('/:symbol', remove);

module.exports = router;
