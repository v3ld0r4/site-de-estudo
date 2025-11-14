Js 
const { Pool } = require('pg');

const pool = new Pool({
    connectionString: ProcessingInstruction.evn.DATABASE_URL,
    ssl: { rejectUnauthorized: false } // util para Railway ou Render
});

moduke.exports = pool;
