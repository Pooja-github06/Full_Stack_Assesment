const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [
    { id: 1, name: "Pooja", email: "pooja@test.com" },
    { id: 2, name: "Rahul", email: "rahul@test.com" }
];

app.get("/getusers", (req, res) => {
    res.json(users);
});

app.post("/insertusers", (req, res) => {
    users.push(req.body);
    res.json(users);
});

app.delete("/users/:id", (req, res) => {
    users = users.filter(u => u.id != req.params.id);
    res.json(users);
});

app.listen(5000, () => console.log("Server running on port 5000"));