import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import twilio from "twilio";
import { initializeApp, getApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import fs from "fs";

let db: FirebaseFirestore.Firestore | null = null;
function getDb() {
  if (!db) {
    try {
      initializeApp();
    } catch (e: any) {
      if (!/already exists/.test(e.message)) throw e;
    }
    
    let databaseId = "(default)";
    try {
      const config = JSON.parse(fs.readFileSync(path.join(process.cwd(), "firebase-applet-config.json"), "utf8"));
      if (config.firestoreDatabaseId) {
        databaseId = config.firestoreDatabaseId;
      }
    } catch (e) {
      console.warn("Could not read firebase-applet-config.json", e);
    }
    
    const app = getApp();
    db = getFirestore(app, databaseId);
  }
  return db;
}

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

// API endpoints
app.post("/api/reservations", async (req, res) => {
  try {
    const { name, whatsapp, carId, agencyId, carBrand, carModel, startDate, endDate, pricePerDay } = req.body;
    
    if (!agencyId) throw new Error("agencyId is required");

    const firestoreDb = getDb();
    const reservationRef = firestoreDb.collection('agencies').doc(agencyId).collection('reservations').doc();
    const reservation = { 
      clientName: name, 
      whatsapp, 
      carId, 
      carBrand, 
      carModel, 
      startDate: startDate || new Date().toISOString(), 
      endDate: endDate || new Date(Date.now() + 86400000).toISOString(), 
      totalPrice: pricePerDay, 
      status: 'En cours',
      createdAt: new Date().toISOString()
    };
    
    await reservationRef.set(reservation);

    const adminNumber = process.env.ADMIN_WHATSAPP_NUMBER || "whatsapp:+212600000000";

    const clientMessage = `Bonjour ${name},\nVotre réservation pour la ${carBrand} ${carModel} est confirmée.\nTotal: ${pricePerDay} MAD/jour.`;
    const clientResult = await sendWhatsApp(`whatsapp:${whatsapp}`, clientMessage);

    const adminMessage = `Nouvelle réservation :\nClient : ${name} (${whatsapp})\nVéhicule : ${carBrand} ${carModel}\nDate: ${startDate || 'N/A'}`;
    const adminResult = await sendWhatsApp(adminNumber, adminMessage);

    if (clientResult.status === "error" || adminResult.status === "error") {
      console.warn(`Erreur Twilio ignorée: ${clientResult.error || adminResult.error}`);
    }

    res.json({ success: true, reservation: { id: reservationRef.id, ...reservation } });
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

app.post("/api/seed", async (req, res) => {
  try {
    const firestore = getDb();
    if (!firestore) {
      return res.status(500).json({ error: "Firestore not initialized" });
    }

    const agencies = [
      { name: 'Auto Flex - Casa Aéroport', city: 'Casablanca', address: 'Aéroport Mohammed V, Terminal 1', phone: '+212 522 00 00 01' },
      { name: 'Auto Flex - Casa Centre', city: 'Casablanca', address: 'Bd d\'Anfa, Centre-ville', phone: '+212 522 00 00 02' },
      { name: 'Auto Flex - Kech Menara', city: 'Marrakech', address: 'Aéroport Menara', phone: '+212 524 00 00 01' },
      { name: 'Auto Flex - Rabat Agdal', city: 'Rabat', address: 'Avenue de France, Agdal', phone: '+212 537 00 00 01' },
      { name: 'Auto Flex - Tanger Ville', city: 'Tanger', address: 'Place des Nations Unies', phone: '+212 539 00 00 01' },
      { name: 'Premium Cars Fès', city: 'Fès', address: 'Avenue Hassan II', phone: '+212 535 00 00 01' },
      { name: 'Agadir Drive', city: 'Agadir', address: 'Marina d\'Agadir', phone: '+212 528 00 00 01' },
      { name: 'Oujda Rent', city: 'Oujda', address: 'Boulevard Mohammed V', phone: '+212 536 00 00 01' },
      { name: 'Dakhla Motors', city: 'Dakhla', address: 'Centre ville', phone: '+212 528 00 00 02' },
      { name: 'Essaouira Loc', city: 'Essaouira', address: 'Bab Marrakech', phone: '+212 524 00 00 02' },
    ];

    const carModels = [
      { brand: 'Dacia', model: 'Logan', category: 'Économique', pricePerDay: 250, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
      { brand: 'Renault', model: 'Clio', category: 'Économique', pricePerDay: 300, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
      { brand: 'Peugeot', model: '208', category: 'Économique', pricePerDay: 320, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
      { brand: 'Volkswagen', model: 'Golf', category: 'Berline', pricePerDay: 450, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
      { brand: 'Hyundai', model: 'Tucson', category: 'SUV', pricePerDay: 600, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
      { brand: 'Mercedes-Benz', model: 'Classe C', category: 'Luxe', pricePerDay: 1200, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
      { brand: 'Range Rover', model: 'Evoque', category: 'Luxe', pricePerDay: 1500, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
      { brand: 'Jeep', model: 'Renegade', category: 'SUV', pricePerDay: 550, image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=400' },
    ];

    const batch = firestore.batch();

    for (let i = 0; i < agencies.length; i++) {
      const agencyData = agencies[i];
      const agencyId = `demo-agency-${i}`;
      const agencyRef = firestore.collection('agencies').doc(agencyId);

      batch.set(agencyRef, {
        ...agencyData,
        email: `contact${i}@${agencyData.name.toLowerCase().replace(/[^a-z]/g, '')}.com`,
        createdAt: new Date().toISOString(),
        isDemo: true
      });

      for (let j = 0; j < 5; j++) {
        const carRef = firestore.collection('agencies').doc(agencyId).collection('cars').doc();
        const randomModel = carModels[Math.floor(Math.random() * carModels.length)];

        batch.set(carRef, {
          ...randomModel,
          year: 2022 + Math.floor(Math.random() * 3),
          seats: 5,
          transmission: Math.random() > 0.5 ? 'Manuelle' : 'Automatique',
          fuelType: Math.random() > 0.5 ? 'Essence' : 'Diesel',
          status: 'Disponible',
          location: agencyData.city
        });
      }
    }

    await batch.commit();
    res.json({ success: true });
  } catch (e: any) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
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
