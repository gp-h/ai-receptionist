import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("✅ Barber AI backend is live.");
});

app.post("/twilio/incoming-call", (req, res) => {
  res.type("text/xml");
  res.send(`<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say>Thanks for calling. We will text you a booking link shortly.</Say>
</Response>`);
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`✅ Server listening on http://localhost:${port}`);
});