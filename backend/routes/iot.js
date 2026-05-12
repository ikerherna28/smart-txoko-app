const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Obtener productos que están por debajo del stock mínimo (Para Pick-to-Light LED rojo)
router.get('/stock-alerts', (req, res) => {
    db.all(`SELECT id, nombre, stock, stock_minimo FROM Productos WHERE stock <= stock_minimo`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Error DB' });
        res.json(rows);
    });
});

module.exports = router;
