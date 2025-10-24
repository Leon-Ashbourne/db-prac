const pool = require("./pool");

async function getUsers() {
    const { rows } = await pool.query("SELECT * FROM usernames");
    return rows;
}

async function insertUser(userName) {
    await pool.query("INSERT INTO  usernames (username) VALUES ($1)", [userName]);
}

module.exports = {
    getUsers,
    insertUser
}


