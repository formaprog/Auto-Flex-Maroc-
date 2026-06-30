import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import twilio from "twilio";

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper to send WhatsApp messages
async function sendWhatsApp(to: string, message: string) {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const fromNumber = process.env.TWILIO_WHATSAPP_NUMBER || "whatsapp:+14155238886";
  
  if (!accountSid || !authToken) {
    console.log(`[SIMULATED WHATSAPP to ${to}]: ${message}`);
    return { status: "simulated", to, message };
  }

  try {
    const client = twilio(accountSid, authToken);
    
    // Format "to" number correctly. 
    // Must be in format "whatsapp:+[country_code][number]"
    let formattedTo = to.replace(/\s+/g, ''); // remove spaces
    if (!formattedTo.startsWith('whatsapp:')) {
      if (!formattedTo.startsWith('+')) {
        formattedTo = `whatsapp:+${formattedTo}`;
      } else {
        formattedTo = `whatsapp:${formattedTo}`;
      }
    } else {
      // It starts with whatsapp:
      // Ensure there is a plus sign after it if it's missing (e.g., whatsapp:212 -> whatsapp:+212)
      if (!formattedTo.startsWith('whatsapp:+')) {
        formattedTo = formattedTo.replace('whatsapp:', 'whatsapp:+');
      }
    }

    let formattedFrom = fromNumber.replace(/\s+/g, '');
    if (!formattedFrom.startsWith('whatsapp:')) {
      if (!formattedFrom.startsWith('+')) {
        formattedFrom = `whatsapp:+${formattedFrom}`;
      } else {
        formattedFrom = `whatsapp:${formattedFrom}`;
      }
    } else {
      if (!formattedFrom.startsWith('whatsapp:+')) {
        formattedFrom = formattedFrom.replace('whatsapp:', 'whatsapp:+');
      }
    }

    const result = await client.messages.create({
      body: message,
      from: formattedFrom,
      to: formattedTo
    });
    return { status: "sent", sid: result.sid };
  } catch (err: any) {
    console.error("Twilio WhatsApp Error:", err.message);
    return { status: "error", error: err.message };
  }
}

// Global in-memory reservations for demo purposes
const memoryReservations: any[] = [];

// API endpoints
app.post("/api/reservations", async (req, res) => {
  try {
    const { name, whatsapp, carBrand, carModel, startDate, endDate, pricePerDay } = req.body;
    const id = Math.random().toString(36).substr(2, 9);
    
    const reservation = { id, name, whatsapp, carBrand, carModel, startDate, endDate, pricePerDay, status: 'confirmed' };
    memoryReservations.push(reservation);

    const adminNumber = process.env.ADMIN_WHATSAPP_NUMBER || "whatsapp:+212600000000";

    const clientMessage = `Bonjour ${name},\nVotre réservation pour la ${carBrand} ${carModel} est confirmée.\nTotal: ${pricePerDay} MAD/jour.`;
    const clientResult = await sendWhatsApp(`whatsapp:${whatsapp}`, clientMessage);

    const adminMessage = `Nouvelle réservation (#${id}) :\nClient : ${name} (${whatsapp})\nVéhicule : ${carBrand} ${carModel}\nDate: ${startDate || 'N/A'}`;
    const adminResult = await sendWhatsApp(adminNumber, adminMessage);

    if (clientResult.status === "error" || adminResult.status === "error") {
      throw new Error(`Erreur Twilio: ${clientResult.error || adminResult.error}`);
    }

    res.json({ success: true, reservation });
  } catch (error: any) {
    console.error("API Error in /api/reservations:", error);
    res.status(500).json({ success: false, error: error.message });
  }
});

app.post("/api/reservations/:id/cancel", async (req, res) => {
  const { id } = req.params;
  const adminNumber = process.env.ADMIN_WHATSAPP_NUMBER || "whatsapp:+212600000000";
  
  const reservationIndex = memoryReservations.findIndex(r => r.id === id);
  if (reservationIndex >= 0) {
    const r = memoryReservations[reservationIndex];
    r.status = 'cancelled';
    
    // Notify Client
    await sendWhatsApp(`whatsapp:${r.whatsapp}`, `Bonjour ${r.name},\nVotre réservation (#${id}) pour la ${r.carBrand} ${r.carModel} a été annulée.`);
    
    // Notify Admin
    await sendWhatsApp(adminNumber, `Annulation de réservation (#${id}) :\nClient : ${r.name} (${r.whatsapp})\nVéhicule : ${r.carBrand} ${r.carModel}`);
    
    res.json({ success: true });
  } else {
    // If testing without real memory ID, just simulate
    await sendWhatsApp(adminNumber, `Annulation de réservation (#${id}) par un client.`);
    res.json({ success: true });
  }
});

app.post("/api/notify/pickup", async (req, res) => {
  const { whatsapp, name, carBrand, carModel } = req.body;
  await sendWhatsApp(`whatsapp:${whatsapp}`, `Rappel : Bonjour ${name}, n'oubliez pas de récupérer votre ${carBrand} ${carModel} aujourd'hui.`);
  res.json({ success: true });
});

app.post("/api/notify/return", async (req, res) => {
  const { whatsapp, name, carBrand, carModel } = req.body;
  await sendWhatsApp(`whatsapp:${whatsapp}`, `Rappel : Bonjour ${name}, le retour de votre ${carBrand} ${carModel} est prévu pour demain. Merci de respecter l'heure de restitution.`);
  res.json({ success: true });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
