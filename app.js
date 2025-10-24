const express = require("express");
const path = require("node:path");
const usersStorage = require("./models/users")
const db = require("./db/queries");


const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({extended: true}));


app.get("/", async (req, res) => {

    const usernames = await db.getUsers();
    console.log("Usernames: ", usernames);
    res.send("Usernames: " + usernames.map(user => user.username).join(", "));
    // res.render("index", {users: users});
})

app.get("/new", (req, res) => {

    res.render("create");
})

app.post("/new", async (req, res) => {

    const { name } = req.body;
    await db.insertUser(name);    
    // usersStorage.addUser({ name });

    // res.redirect("/");
})



const PORT = process.env.PORT || 5423;

app.listen(PORT, (error) => {
    if(error) throw error;
    console.log(`successfully connected and the port listening at: ${PORT}`);
})

