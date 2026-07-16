import express from "express";
import dotenv from "dotenv";
import webhook from "./whatsapp/webhook";

dotenv.config();

const app = express();

app.use(express.json());

app.use("/webhook", webhook);

app.get("/", (req, res) => {
  res.json({
    app: "TreasurePal WhatsApp Bot",

    status: "running",
  });
});

app.listen(3000, () => console.log("Bot running on port 3000"));
