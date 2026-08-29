const express = require("express");
const app = express();

// Railway injects the PORT env var at runtime — always read it, never hardcode a port.
const PORT = process.env.PORT || 3000;

app.use(express.json());

// A little in-memory counter so you can see state change between requests.
let visits = 0;

app.get("/", (req, res) => {
    visits += 1;
    res.json({
          message: "Hello from your Railway demo API!",
          visits,
          timestamp: new Date().toISOString(),
    });
});

// Railway (and most platforms) like a dedicated health check endpoint.
app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" });
});

// Simple echo endpoint to show request handling.
app.get("/greet/:name", (req, res) => {
    res.json({ greeting: `Hey, ${req.params.name}! This is live on Railway.` });
});

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
