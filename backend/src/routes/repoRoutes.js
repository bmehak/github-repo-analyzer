const express = require('express');
const router = express.Router();

const {
  analyzeRepo,
  getHistory,
  clearCache,
  healthCheck,
} = require('../controllers/repoController');

router.get('/health', healthCheck);

router.post('/analyze', analyzeRepo);

router.get('/history', getHistory);

router.delete('/cache', clearCache);

module.exports = router;