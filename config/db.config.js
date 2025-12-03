const { Pool } = require('pg')

const pool = new Pool({
    user: 'postgres',
    password: 'andslite',
    host: 'localhost',
    port: 27018,
    database: 'rate_limiting'
})


async function initDb(){
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS user_request (
                id SERIAL PRIMARY KEY,
                user_id VARCHAR(255) NOT NULL,
                request_time TIMESTAMP NOT NULL
            );
        `);
    
        await pool.query(`
            CREATE TABLE IF NOT EXISTS ip_request (
                id SERIAL PRIMARY KEY,
                ip VARCHAR(255) NOT NULL,
                request_time TIMESTAMP NOT NULL
            );
        `);
    
        console.log('Database got initialised');
        
    } catch (error) {
        console.error('got error in initialising db', error);
    }
}

module.exports = {
    initDb,
    pool
}