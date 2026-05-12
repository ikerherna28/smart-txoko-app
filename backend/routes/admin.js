const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Stats (Total ingresos, total deudas, total productos)
router.get('/stats', (req, res) => {
    const stats = {};
    db.serialize(() => {
        db.get("SELECT SUM(total) as ingresos FROM Pedidos", (err, row) => {
            stats.ingresos = row ? row.ingresos || 0 : 0;
            db.get("SELECT COUNT(*) as pedidos FROM Pedidos", (err, row) => {
                stats.pedidos = row ? row.pedidos || 0 : 0;
                db.get("SELECT SUM(saldo_actual) as deuda FROM Usuarios WHERE saldo_actual < 0", (err, row) => {
                    // La deuda vendrá como negativa, la pasamos a positiva para visualización si se quiere, o se deja tal cual.
                    stats.deuda = row ? Math.abs(row.deuda || 0) : 0;
                    res.json(stats);
                });
            });
        });
    });
});

// Obtener Socios (para deudas)
router.get('/socios', (req, res) => {
    db.all("SELECT id, nombre, numero_socio, saldo_actual FROM Usuarios WHERE rol='socio' ORDER BY saldo_actual ASC", (err, rows) => {
        res.json(rows || []);
    });
});

// Crear Socio
router.post('/socios', (req, res) => {
    const { nombre, numero_socio, pin } = req.body;
    db.run(`INSERT INTO Usuarios (nombre, numero_socio, pin) VALUES (?, ?, ?)`, [nombre, numero_socio, pin], function(err) {
        if (err) return res.status(500).json({ error: 'Error al crear socio' });
        res.json({ success: true, id: this.lastID });
    });
});

// Recargar saldo a un socio
router.post('/socios/:id/recargar', (req, res) => {
    const { id } = req.params;
    const { cantidad } = req.body;
    db.run(`UPDATE Usuarios SET saldo_actual = saldo_actual + ? WHERE id = ?`, [cantidad, id], function(err) {
        if (err) return res.status(500).json({ error: 'Error al recargar saldo' });
        res.json({ success: true });
    });
});

// Editar Socio
router.put('/socios/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, numero_socio, pin } = req.body;
    
    // Si envían PIN nuevo se actualiza, si no, se deja el viejo
    if (pin && pin.trim() !== '') {
        db.run(`UPDATE Usuarios SET nombre=?, numero_socio=?, pin=? WHERE id=?`, [nombre, numero_socio, pin, id], function(err) {
            if (err) return res.status(500).json({ error: 'Error al actualizar socio' });
            res.json({ success: true });
        });
    } else {
        db.run(`UPDATE Usuarios SET nombre=?, numero_socio=? WHERE id=?`, [nombre, numero_socio, id], function(err) {
            if (err) return res.status(500).json({ error: 'Error al actualizar socio' });
            res.json({ success: true });
        });
    }
});

// Eliminar Socio
router.delete('/socios/:id', (req, res) => {
    const { id } = req.params;
    db.run(`DELETE FROM Usuarios WHERE id=?`, [id], function(err) {
        if (err) return res.status(500).json({ error: 'Error al borrar socio' });
        res.json({ success: true });
    });
});

// CRUD Productos
router.post('/products', (req, res) => {
    const { nombre, categoria, precio, stock, imagen_url } = req.body;
    db.run(`INSERT INTO Productos (nombre, categoria, precio, stock, imagen_url) VALUES (?, ?, ?, ?, ?)`,
        [nombre, categoria, precio, stock, imagen_url || 'https://via.placeholder.com/150'], function(err) {
        if (err) return res.status(500).json({ error: 'Error al crear' });
        res.json({ success: true, id: this.lastID });
    });
});

router.put('/products/:id', (req, res) => {
    const { id } = req.params;
    const { nombre, categoria, precio, stock, imagen_url } = req.body;
    db.run(`UPDATE Productos SET nombre=?, categoria=?, precio=?, stock=?, imagen_url=? WHERE id=?`,
        [nombre, categoria, precio, stock, imagen_url, id], function(err) {
        if (err) return res.status(500).json({ error: 'Error al actualizar' });
        res.json({ success: true });
    });
});

router.delete('/products/:id', (req, res) => {
    const { id } = req.params;
    db.run(`DELETE FROM Productos WHERE id=?`, [id], function(err) {
        if (err) return res.status(500).json({ error: 'Error al borrar' });
        res.json({ success: true });
    });
});

module.exports = router;
