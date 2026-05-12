const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// La base de datos se guarda en la carpeta database
const dbPath = path.resolve(__dirname, '../../database/smart_txoko.sqlite');

const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error al conectar con SQLite:', err.message);
    } else {
        console.log('Conectado a la base de datos SQLite (Smart Txoko).');
        initDb();
    }
});

function initDb() {
    db.serialize(() => {
        // 1. Tabla Usuarios (Socios y Admin)
        db.run(`CREATE TABLE IF NOT EXISTS Usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            numero_socio TEXT UNIQUE NOT NULL,
            pin TEXT NOT NULL,
            rol TEXT CHECK(rol IN ('socio', 'admin')) NOT NULL DEFAULT 'socio',
            saldo_actual REAL DEFAULT 0.0
        )`);

        // 2. Tabla Productos (Con stock mínimo para Pick-to-Light)
        db.run(`CREATE TABLE IF NOT EXISTS Productos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            categoria TEXT,
            precio REAL NOT NULL,
            stock INTEGER NOT NULL,
            imagen_url TEXT,
            stock_minimo INTEGER DEFAULT 5 
        )`);

        // 3. Tabla Mesas
        db.run(`CREATE TABLE IF NOT EXISTS Mesas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            numero INTEGER UNIQUE NOT NULL,
            capacidad INTEGER NOT NULL,
            estado TEXT CHECK(estado IN ('libre', 'ocupada')) DEFAULT 'libre'
        )`);

        // 4. Tabla Pedidos
        db.run(`CREATE TABLE IF NOT EXISTS Pedidos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            usuario_id INTEGER,
            total REAL NOT NULL,
            fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
            metodo_pago TEXT CHECK(metodo_pago IN ('saldo', 'efectivo')) NOT NULL,
            FOREIGN KEY(usuario_id) REFERENCES Usuarios(id)
        )`);

        // 5. Tabla Detalle_Pedidos
        db.run(`CREATE TABLE IF NOT EXISTS Detalle_Pedidos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            pedido_id INTEGER,
            producto_id INTEGER,
            cantidad INTEGER NOT NULL,
            precio_unitario REAL NOT NULL,
            FOREIGN KEY(pedido_id) REFERENCES Pedidos(id),
            FOREIGN KEY(producto_id) REFERENCES Productos(id)
        )`);

        // 6. Tabla Reservas
        db.run(`CREATE TABLE IF NOT EXISTS Reservas (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            mesa_id INTEGER NOT NULL,
            usuario_id INTEGER NOT NULL,
            fecha DATE NOT NULL,
            comensales INTEGER NOT NULL,
            FOREIGN KEY(mesa_id) REFERENCES Mesas(id),
            FOREIGN KEY(usuario_id) REFERENCES Usuarios(id)
        )`);
        
        console.log('Tablas inicializadas correctamente.');
        
        // Insertar un Socio de prueba para arrancar el sistema
        db.get("SELECT COUNT(*) AS count FROM Usuarios", (err, row) => {
            if (row && row.count === 0) {
                db.run(`INSERT INTO Usuarios (nombre, numero_socio, pin, rol, saldo_actual) 
                        VALUES ('Socio de Prueba', '123', '4567', 'socio', 50.00)`);
                console.log('Usuario de prueba creado -> Nº Socio: 123, PIN: 4567');

                db.run(`INSERT INTO Usuarios (nombre, numero_socio, pin, rol, saldo_actual) 
                        VALUES ('Administrador', '000', '0000', 'admin', 0.00)`);
                console.log('Usuario ADMIN creado -> Nº Socio: 000, PIN: 0000');
            }
        });

        // Insertar productos de prueba (Solo bebidas)
        db.get("SELECT COUNT(*) AS count FROM Productos", (err, row) => {
            if (row && row.count === 0) {
                const stmt = db.prepare(`INSERT INTO Productos (nombre, categoria, precio, stock, imagen_url) VALUES (?, ?, ?, ?, ?)`);
                // Cervezas
                stmt.run('Caña Estrella Galicia', 'Cervezas', 1.50, 100, 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=300&q=80');
                stmt.run('1/3 Mahou 5 Estrellas', 'Cervezas', 2.00, 50, 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=300&q=80');
                stmt.run('1/3 1906 Reserva', 'Cervezas', 2.50, 40, 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=300&q=80');
                stmt.run('Radler con Limón', 'Cervezas', 2.00, 30, 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=300&q=80');
                
                // Vinos
                stmt.run('Copa Vino Crianza Rioja', 'Vinos', 2.50, 80, 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=300&q=80');
                stmt.run('Botella Rioja Reserva', 'Vinos', 15.00, 20, 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?w=300&q=80');
                stmt.run('Txakoli Gorka Izagirre', 'Vinos', 12.00, 15, 'https://images.unsplash.com/photo-1563299796-1759b81f1484?w=300&q=80');
                stmt.run('Copa Txakoli', 'Vinos', 2.00, 40, 'https://images.unsplash.com/photo-1563299796-1759b81f1484?w=300&q=80');
                
                // Refrescos
                stmt.run('Coca-Cola Original', 'Refrescos', 1.80, 60, 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=300&q=80');
                stmt.run('Coca-Cola Zero', 'Refrescos', 1.80, 60, 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=300&q=80');
                stmt.run('Aquarius Limón', 'Refrescos', 2.00, 40, 'https://images.unsplash.com/photo-1558500216-7d6f517591ce?w=300&q=80');
                stmt.run('Nestea', 'Refrescos', 2.00, 40, 'https://images.unsplash.com/photo-1558500216-7d6f517591ce?w=300&q=80');
                stmt.run('Agua Mineral 50cl', 'Refrescos', 1.00, 100, 'https://images.unsplash.com/photo-1546872583-0498b5aee178?w=300&q=80');

                // Cafés e Infusiones
                stmt.run('Café Solo', 'Cafés e Infusiones', 1.20, 200, 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=300&q=80');
                stmt.run('Café Cortado', 'Cafés e Infusiones', 1.30, 200, 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=300&q=80');
                stmt.run('Café con Leche', 'Cafés e Infusiones', 1.50, 200, 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=300&q=80');
                stmt.run('Infusión Manzanilla', 'Cafés e Infusiones', 1.20, 50, 'https://images.unsplash.com/photo-1576092762791-dd9e2220abd1?w=300&q=80');
                
                // Licores
                stmt.run('Chupito Patxaran', 'Licores', 2.50, 30, 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=300&q=80');
                stmt.run('Chupito Orujo Hierbas', 'Licores', 2.50, 30, 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=300&q=80');
                stmt.run('Copa Gin Tonic', 'Licores', 6.00, 40, 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=300&q=80');
                
                stmt.finalize();
                console.log('Productos de prueba creados.');
            }
        });

        // Insertar mesas de prueba (Un restaurante más grande)
        db.get("SELECT COUNT(*) AS count FROM Mesas", (err, row) => {
            if (row && row.count === 0) {
                const stmt = db.prepare(`INSERT INTO Mesas (numero, capacidad, estado) VALUES (?, ?, ?)`);
                stmt.run(1, 4, 'libre');
                stmt.run(2, 4, 'libre');
                stmt.run(3, 8, 'libre');
                stmt.run(4, 12, 'libre');
                stmt.run(5, 2, 'libre');
                stmt.run(6, 6, 'libre');
                stmt.run(7, 4, 'libre');
                stmt.run(8, 4, 'libre');
                stmt.run(9, 6, 'libre');
                stmt.run(10, 10, 'libre');
                stmt.finalize();
                console.log('10 Mesas de prueba creadas.');
            }
        });
    });
}

module.exports = db;
