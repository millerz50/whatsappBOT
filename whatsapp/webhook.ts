import { Router } from "express";
import { handleIncomingMessage } from "../services/message-service";

const router = Router();

router.get("/", (req, res) => {
  const mode = req.query["hub.mode"];

  const token = req.query["hub.verify_token"];

  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === process.env.VERIFY_TOKEN) {
    return res.send(challenge);
  }

  res.sendStatus(403);
});

router.post("/", async (req, res) => {
  const body = req.body;

  const message = body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];

  if (message) {
    await handleIncomingMessage(
      message.from,

      message.text.body,
    );
  }

  res.sendStatus(200);
});

export default router;
