import { sendWhatsAppMessage } from "../whatsapp/client";
import { generateAIResponse } from "../ai/assistant";

export async function handleIncomingMessage(from: string, text: string) {
  console.log("Incoming:", from, text);

  const message = text.toLowerCase();

  if (message === "hello" || message === "hi") {
    await sendWhatsAppMessage(
      from,
      `Welcome to TreasurePal 🏠

I can help you:

1. Find properties
2. Search locations
3. Contact agents

Type:
properties`,
    );

    return;
  }

  if (message === "properties") {
    await sendWhatsAppMessage(
      from,
      `Latest properties:

🏠 3 Bedroom House
📍 Borrowdale Harare
💰 $120 000


🏢 Apartment
📍 Avondale
💰 $65 000`,
    );

    return;
  }

  const aiReply = await generateAIResponse(text);

  await sendWhatsAppMessage(from, aiReply);
}
