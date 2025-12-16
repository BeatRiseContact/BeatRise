
const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static(".")); 

const FILE = "prelogins.json";

// POST - Ajouter une pré-inscription
app.post("/api/prelogin", (req, res) => {
    const { email, role } = req.body;
    if (!email || !role) return res.status(400).json({ error: "Missing fields" });

    let data = [];
    if (fs.existsSync(FILE)) data = JSON.parse(fs.readFileSync(FILE));

    data.push({ email, role, date: new Date().toISOString() });

    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
    res.json({ success: true });
});

// GET - Stats
app.get("/api/stats", (req, res) => {
    let data = [];
    if (fs.existsSync(FILE)) data = JSON.parse(fs.readFileSync(FILE));

    const stats = {
        producer: data.filter(e => e.role === "producer").length,
        rapper: data.filter(e => e.role === "rapper").length,
        other: data.filter(e => e.role === "other").length
    };

    res.json(stats);
});

app.listen(3000, () => console.log("Serveur lancé sur http://localhost:3000"));
