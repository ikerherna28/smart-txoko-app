const express = require('express');
const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const router = express.Router();
const db = require('../config/db');

// Autenticación de Socio / Admin
router.post('/login', (req, res) => {
    const { numero_socio, pin } = req.body;
    db.get(`SELECT id, nombre, numero_socio, rol, saldo_actual FROM Usuarios WHERE numero_socio = ? AND pin = ?`, 
    [numero_socio, pin], 
    (err, user) => {
        if (err) return res.status(500).json({ error: 'Error en la base de datos' });
        if (!user) return res.status(401).json({ error: 'Nº Socio o PIN incorrecto' });
        res.json({ success: true, user });
    });
});

// Obtener Productos
router.get('/products', (req, res) => {
    db.all(`SELECT * FROM Productos ORDER BY categoria, nombre`, [], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Error al obtener productos' });
        res.json(rows);
    });
});

// Crear Pedido (Checkout)
router.post('/orders', (req, res) => {
    const { usuario_id, total, metodo_pago, carrito } = req.body; // carrito: [{id, cantidad, precio}]
    
    if (!usuario_id || !carrito || carrito.length === 0) {
        return res.status(400).json({ error: 'Datos incompletos' });
    }

    db.serialize(() => {
        db.run("BEGIN TRANSACTION");
        
        db.run(`INSERT INTO Pedidos (usuario_id, total, metodo_pago) VALUES (?, ?, ?)`, 
        [usuario_id, total, metodo_pago], 
        function(err) {
            if (err) {
                db.run("ROLLBACK");
                return res.status(500).json({ error: 'Error al crear pedido' });
            }
            
            const pedido_id = this.lastID;
            const stmt = db.prepare(`INSERT INTO Detalle_Pedidos (pedido_id, producto_id, cantidad, precio_unitario) VALUES (?, ?, ?, ?)`);
            const updateStockStmt = db.prepare(`UPDATE Productos SET stock = stock - ? WHERE id = ?`);

            let hasError = false;
            for (let item of carrito) {
                stmt.run(pedido_id, item.id, item.cantidad, item.precio, (err) => {
                    if (err) hasError = true;
                });
                updateStockStmt.run(item.cantidad, item.id, (err) => {
                    if (err) hasError = true;
                });
            }
            stmt.finalize();
            updateStockStmt.finalize();

            if (metodo_pago === 'saldo') {
                db.run(`UPDATE Usuarios SET saldo_actual = saldo_actual - ? WHERE id = ?`, [total, usuario_id], (err) => {
                    if (err) hasError = true;
                });
            }

            if (hasError) {
                db.run("ROLLBACK");
                return res.status(500).json({ error: 'Error al procesar detalles' });
            } else {
                db.run("COMMIT");
                res.json({ success: true, pedido_id });
            }
        });
    });
});

// Obtener Mesas (Disponibilidad por fecha)
router.get('/mesas', (req, res) => {
    const { date } = req.query; // YYYY-MM-DD
    const searchDate = date || new Date().toISOString().split('T')[0];

    db.all(`
        SELECT m.id, m.numero, m.capacidad, 
               CASE WHEN r.id IS NOT NULL THEN 'ocupada' ELSE 'libre' END as estado
        FROM Mesas m
        LEFT JOIN Reservas r ON m.id = r.mesa_id AND r.fecha = ?
        ORDER BY m.numero
    `, [searchDate], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Error al obtener mesas' });
        res.json(rows);
    });
});

// Crear Reserva
router.post('/reservas', (req, res) => {
    const { mesa_id, usuario_id, fecha, comensales } = req.body;
    db.get(`SELECT id FROM Reservas WHERE mesa_id = ? AND fecha = ?`, [mesa_id, fecha], (err, row) => {
        if (err) return res.status(500).json({ error: 'Error BD' });
        if (row) return res.status(400).json({ error: 'La mesa ya está reservada para este día' });
        
        db.run(`INSERT INTO Reservas (mesa_id, usuario_id, fecha, comensales) VALUES (?, ?, ?, ?)`, 
        [mesa_id, usuario_id, fecha, comensales], function(err) {
            if (err) return res.status(500).json({ error: 'Error al crear reserva' });
            res.json({ success: true });
        });
    });
});

// Anular / Liberar Mesa
router.delete('/reservas', (req, res) => {
    const { mesa_id, fecha } = req.body;
    db.run(`DELETE FROM Reservas WHERE mesa_id = ? AND fecha = ?`, [mesa_id, fecha], function(err) {
        if (err) return res.status(500).json({ error: 'Error BD' });
        res.json({ success: true });
    });
});

// Obtener mis últimos pedidos
router.get('/orders/me', (req, res) => {
    const { user_id } = req.query;
    if (!user_id) return res.status(400).json({error: 'Falta user_id'});

    db.all(`
        SELECT p.id, p.fecha, p.total, p.metodo_pago,
               dp.cantidad, dp.precio_unitario, pr.nombre
        FROM Pedidos p
        JOIN Detalle_Pedidos dp ON p.id = dp.pedido_id
        JOIN Productos pr ON dp.producto_id = pr.id
        WHERE p.usuario_id = ?
        ORDER BY p.fecha DESC
    `, [user_id], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Error BD' });
        
        const ordersMap = {};
        rows.forEach(row => {
            if (!ordersMap[row.id]) {
                ordersMap[row.id] = {
                    id: row.id,
                    fecha: row.fecha,
                    total: row.total,
                    metodo_pago: row.metodo_pago,
                    items: []
                };
            }
            ordersMap[row.id].items.push({
                nombre: row.nombre,
                cantidad: row.cantidad,
                precio: row.precio_unitario
            });
        });

        res.json(Object.values(ordersMap));
    });
});

// Obtener TODOS los pedidos (Global Admin)
router.get('/orders/all', (req, res) => {
    db.all(`
        SELECT p.id, p.fecha, p.total, p.metodo_pago, u.nombre as socio_nombre, u.numero_socio,
               dp.cantidad, dp.precio_unitario, pr.nombre as producto_nombre
        FROM Pedidos p
        JOIN Usuarios u ON p.usuario_id = u.id
        JOIN Detalle_Pedidos dp ON p.id = dp.pedido_id
        JOIN Productos pr ON dp.producto_id = pr.id
        ORDER BY p.fecha DESC
    `, [], (err, rows) => {
        if (err) return res.status(500).json({ error: 'Error BD' });
        
        const ordersMap = {};
        rows.forEach(row => {
            if (!ordersMap[row.id]) {
                ordersMap[row.id] = {
                    id: row.id,
                    fecha: row.fecha,
                    total: row.total,
                    metodo_pago: row.metodo_pago,
                    socio_nombre: row.socio_nombre,
                    numero_socio: row.numero_socio,
                    items: []
                };
            }
            ordersMap[row.id].items.push({
                nombre: row.producto_nombre,
                cantidad: row.cantidad,
                precio: row.precio_unitario
            });
        });

        res.json(Object.values(ordersMap));
    });
});

// Generate PDF ticket for a single order
router.get('/orders/:id/pdf', (req, res) => {
    const orderId = req.params.id;
    db.get(`SELECT p.id, p.fecha, p.total, p.metodo_pago, u.nombre as socio_nombre, u.numero_socio
            FROM Pedidos p JOIN Usuarios u ON p.usuario_id = u.id WHERE p.id = ?`, [orderId], (err, order) => {
        if (err || !order) return res.status(404).json({ error: 'Pedido no encontrado' });
        // Get order items
        db.all(`SELECT pr.nombre, dp.cantidad, dp.precio_unitario FROM Detalle_Pedidos dp JOIN Productos pr ON dp.producto_id = pr.id WHERE dp.pedido_id = ?`, [orderId], (err, items) => {
            if (err) return res.status(500).json({ error: 'Error al obtener items' });
            const doc = new PDFDocument({ margin: 40, size: 'A4' });
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `attachment; filename=pedido_${orderId}.pdf`);
            doc.pipe(res);
            // Logo
            const logoPath = path.join(__dirname, '../../frontend/assets/img/Logo-SF.png');
            if (fs.existsSync(logoPath)) {
                doc.image(logoPath, 40, 40, { width: 80 });
            }
            doc.fontSize(20).text('Ticket de Compra', { align: 'center' });
            doc.moveDown();
            doc.fontSize(12).text(`Pedido N.º: ${order.id}`);
            doc.text(`Fecha: ${order.fecha}`);
            doc.text(`Socio: ${order.socio_nombre} (#${order.numero_socio})`);
            doc.text(`Método de pago: ${order.metodo_pago}`);
            doc.moveDown();
            doc.fontSize(14).text('Productos:', { underline: true });
            items.forEach(item => {
                doc.fontSize(12).text(`${item.cantidad} x ${item.nombre} - €${(item.precio_unitario * item.cantidad).toFixed(2)}`);
            });
            doc.moveDown();
            doc.fontSize(16).text(`TOTAL: €${order.total.toFixed(2)}`, { align: 'right' });
            doc.end();
        });
    });
});

// Generate PDF for all orders (optionally filtered by date range)
router.get('/orders/all/pdf', (req, res) => {
    const { from, to } = req.query; // expect YYYY-MM-DD format
    let query = `SELECT p.id, p.fecha, p.total, p.metodo_pago, u.nombre as socio_nombre, u.numero_socio
                 FROM Pedidos p JOIN Usuarios u ON p.usuario_id = u.id`;
    const params = [];
    if (from && to) {
        query += ' WHERE date(p.fecha) BETWEEN ? AND ?';
        params.push(from, to);
    }
    query += ' ORDER BY p.fecha DESC';
    db.all(query, params, (err, orders) => {
        if (err) return res.status(500).json({ error: 'Error al obtener pedidos' });
        const doc = new PDFDocument({ margin: 40, size: 'A4' });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=historial_pedidos.pdf');
        doc.pipe(res);
        const logoPath = path.join(__dirname, '../../frontend/assets/img/Logo-SF.png');
        if (fs.existsSync(logoPath)) {
            doc.image(logoPath, 40, 40, { width: 80 });
        }
        doc.fontSize(20).text('Historial de Pedidos', { align: 'center' });
        doc.moveDown();
        const renderOrder = (order, callback) => {
            doc.fontSize(12).text(`Pedido N.º: ${order.id} | Fecha: ${order.fecha} | Socio: ${order.socio_nombre} (#${order.numero_socio}) | Pago: ${order.metodo_pago}`);
            // fetch items for this order
            db.all(`SELECT pr.nombre, dp.cantidad, dp.precio_unitario FROM Detalle_Pedidos dp JOIN Productos pr ON dp.producto_id = pr.id WHERE dp.pedido_id = ?`, [order.id], (err, items) => {
                if (err) return callback(err);
                items.forEach(item => {
                    doc.text(`   - ${item.cantidad} x ${item.nombre} = €${(item.precio_unitario * item.cantidad).toFixed(2)}`);
                });
                doc.text(`   TOTAL: €${order.total.toFixed(2)}`);
                doc.moveDown();
                callback();
            });
        };
        // Process orders sequentially to keep PDF order
        const processNext = (index) => {
            if (index >= orders.length) { doc.end(); return; }
            renderOrder(orders[index], (err) => {
                if (err) { doc.end(); return; }
                processNext(index + 1);
            });
        };
        processNext(0);
    });
});

module.exports = router;
