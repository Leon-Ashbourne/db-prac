const { Pool } = require("pg");
const dotenv = require("dotenv");

dotenv.config();


module.exports = new Pool({
    host: "localhost",
    user: process.env.USERR,
    database: process.env.DATABASE_NAME,
    password: process.env.DATABASE_PASSWORD,
    port: 5423,
})
