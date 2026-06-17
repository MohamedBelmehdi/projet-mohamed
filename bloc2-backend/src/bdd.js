// connexion MySQL (pool)
import mysql from 'mysql2/promise';

let pool;

export function getPool() {
    if (!pool) {
        pool = mysql.createPool({
            host: process.env.DB_HOST || 'localhost',
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER || 'wakdo',
            password: process.env.DB_PASS || 'wakdo',
            database: process.env.DB_NAME || 'wakdo_db',
            connectionLimit: 10,
        });
    }
    return pool;
}

// raccourci pour faire des requetes prepared
export async function q(sql, params = []) {
    const [rows] = await getPool().execute(sql, params);
    return rows;
}
