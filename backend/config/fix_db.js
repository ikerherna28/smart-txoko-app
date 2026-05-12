const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.resolve(__dirname, '../../database/smart_txoko.sqlite');

const db = new sqlite3.Database(dbPath);
db.serialize(() => {
    db.run("UPDATE Productos SET imagen_url = 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=300&q=80' WHERE nombre IN ('Aquarius Limón', 'Nestea');");
    db.run("UPDATE Productos SET imagen_url = 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=300&q=80' WHERE nombre IN ('Txakoli Gorka Izagirre', 'Copa Txakoli');");
});
db.close();
console.log("DB images updated!");
