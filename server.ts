import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import pg from "pg";
import { GoogleGenAI } from "@google/genai";
import { nanoid } from "nanoid";
import axios from "axios";
import helmet from "helmet";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const ARCHETYPES_DATA: Record<string, any> = {
  "SP1": { "mbti": "ET(S)", "socio": "LSE", "tritype": "136", "wing": "1w9", "psychosophy": "LVFE", "bigFive": "XLOAN", "temperament": "MelChol/CholMel", "alignment": "Lawful Good", "rarity": "2.5%" },
  "SX1": { "mbti": "ET(S)", "socio": "LSE", "tritype": "127", "wing": "1w2", "psychosophy": "VFLE", "bigFive": "SXOEN", "temperament": "Choleric/CholMel", "alignment": "Lawful Evil", "rarity": "1.8%" },
  "SO1": { "mbti": "ET(N)", "socio": "LIE", "tritype": "135", "wing": "1w2", "psychosophy": "VLFE", "bigFive": "XCOEX", "temperament": "CholMel/MelChol", "alignment": "Lawful Neutral", "rarity": "2.1%" },
  "SP2": { "mbti": "EF(S)", "socio": "ESE", "tritype": "279", "wing": "2w3", "psychosophy": "FEVL", "bigFive": "SLXXX", "temperament": "SanMel/SanPhleg", "alignment": "True Neutral Good", "rarity": "3.2%" },
  "SX2": { "mbti": "EF(S)", "socio": "ESE", "tritype": "278", "wing": "2w3", "psychosophy": "FEVL", "bigFive": "SLUXX", "temperament": "SanChol/Sanguine", "alignment": "Chaotic Neutral Good", "rarity": "2.8%" },
  "SO2": { "mbti": "EF(N)", "socio": "EIE", "tritype": "271", "wing": "2w1", "psychosophy": "VELF", "bigFive": "SXOXI", "temperament": "CholMel/CholSan", "alignment": "Lawful Neutral Good", "rarity": "2.4%" },
  "SP3": { "mbti": "ET(S)", "socio": "LSE", "tritype": "361", "wing": "3w4", "psychosophy": "FVLE", "bigFive": "XCOXN", "temperament": "CholPhleg/CholMel", "alignment": "Lawful Neutral Good", "rarity": "3.5%" },
  "SX3": { "mbti": "EF(S)", "socio": "ESE", "tritype": "379", "wing": "3w2", "psychosophy": "FEVL", "bigFive": "SLOAX", "temperament": "SanMel/SanPhleg", "alignment": "Neutral Good", "rarity": "4.1%" },
  "SO3": { "mbti": "ET(N)", "socio": "LIE", "tritype": "378", "wing": "3w4", "psychosophy": "FLVE", "bigFive": "SXOEI", "temperament": "Choleric/CholSan", "alignment": "Lawful Neutral Evil", "rarity": "3.8%" },
  "SP4": { "mbti": "IF(N)", "socio": "EII", "tritype": "461", "wing": "4w5", "psychosophy": "EVFL", "bigFive": "RXOAX", "temperament": "Melancholic/MelPhleg", "alignment": "Neutral Good", "rarity": "1.5%" },
  "SX4": { "mbti": "IF(S)", "socio": "ESI", "tritype": "468", "wing": "4w3", "psychosophy": "EFVL", "bigFive": "XLUEI", "temperament": "MelChol/MelSan", "alignment": "Chaotic Neutral Evil", "rarity": "1.2%" },
  "SO4": { "mbti": "IF(N)", "socio": "EII", "tritype": "469", "wing": "4w5", "psychosophy": "ELVF", "bigFive": "RLUXI", "temperament": "MelSan/Melancholic", "alignment": "True Neutral Good", "rarity": "1.7%" },
  "SP5": { "mbti": "IN(T)", "socio": "ILI", "tritype": "594", "wing": "5w4", "psychosophy": "LFEV", "bigFive": "RXUEI", "temperament": "PhlegMel/MelPhleg", "alignment": "True Neutral", "rarity": "2.0%" },
  "SX5": { "mbti": "IN(F)", "socio": "IEI", "tritype": "514", "wing": "5w4", "psychosophy": "LEVF", "bigFive": "RLXXI", "temperament": "MelPhleg/Melancholic", "alignment": "True Neutral", "rarity": "1.4%" },
  "SO5": { "mbti": "IN(T)", "socio": "ILI", "tritype": "513", "wing": "5w6", "psychosophy": "LVEF", "bigFive": "RXOEI", "temperament": "Melancholic/MelChol", "alignment": "True Neutral", "rarity": "1.9%" },
  "SP6": { "mbti": "IF(N)", "socio": "EII", "tritype": "694", "wing": "6w7", "psychosophy": "LEFV", "bigFive": "RLOAX", "temperament": "MelPhleg/PhlegMel", "alignment": "Lawful Good", "rarity": "4.5%" },
  "SX6": { "mbti": "IT(S)", "socio": "LSI", "tritype": "683", "wing": "6w5", "psychosophy": "LFVE", "bigFive": "RLXEX", "temperament": "MelChol/CholMel", "alignment": "Lawful Evil", "rarity": "3.2%" },
  "SO6": { "mbti": "IT(N)", "socio": "LII", "tritype": "613", "wing": "6w5", "psychosophy": "LVFE", "bigFive": "RLOEX", "temperament": "Melancholic/MelChol", "alignment": "Lawful Neutral", "rarity": "3.9%" },
  "SP7": { "mbti": "EN(T)", "socio": "ILE", "tritype": "783", "wing": "7w8", "psychosophy": "VLFE", "bigFive": "SXUEI", "temperament": "SanChol/SanPhleg", "alignment": "Chaotic Neutral Evil", "rarity": "2.7%" },
  "SX7": { "mbti": "EN(F)", "socio": "IEE", "tritype": "792", "wing": "7w6", "psychosophy": "ELFV", "bigFive": "SLUXI", "temperament": "Sanguine/SanMel", "alignment": "Chaotic Neutral Good", "rarity": "3.1%" },
  "SO7": { "mbti": "EN(T)", "socio": "ILE", "tritype": "712", "wing": "7w6", "psychosophy": "VLEF", "bigFive": "SCXXI", "temperament": "SanPhleg/Sanguine", "alignment": "Chaotic Neutral Good", "rarity": "2.9%" },
  "SP8": { "mbti": "ES(T)", "socio": "SLE", "tritype": "835", "wing": "8w9", "psychosophy": "VFEL", "bigFive": "XCXEN", "temperament": "CholPhleg/Choleric", "alignment": "Chaotic Neutral Evil", "rarity": "2.2%" },
  "SX8": { "mbti": "ES(F)", "socio": "SEE", "tritype": "827", "wing": "8w7", "psychosophy": "VFLE", "bigFive": "SXUEN", "temperament": "CholSan/Choleric", "alignment": "Chaotic Evil", "rarity": "1.9%" },
  "SO8": { "mbti": "ES(F)", "socio": "SEE", "tritype": "826", "wing": "8w7", "psychosophy": "VFLE", "bigFive": "SCXXN", "temperament": "CholSan/Choleric", "alignment": "Chaotic Good", "rarity": "2.1%" },
  "SP9": { "mbti": "IS(T)", "socio": "SLI", "tritype": "945", "wing": "9w8", "psychosophy": "FLEV", "bigFive": "RCUXN", "temperament": "PhlegChol/Phlegmatic", "alignment": "True Neutral", "rarity": "4.8%" },
  "SX9": { "mbti": "IS(F)", "socio": "SEI", "tritype": "946", "wing": "9w1", "psychosophy": "FELV", "bigFive": "RXUAX", "temperament": "PhlegMel/Phlegmatic", "alignment": "Neutral Good", "rarity": "4.2%" },
  "SO9": { "mbti": "IS(F)", "socio": "SEI", "tritype": "927", "wing": "9w1", "psychosophy": "FELV", "bigFive": "XCOAN", "temperament": "PhlegSan/Phlegmatic", "alignment": "Neutral Good", "rarity": "4.4%" }
};

import compression from "compression";

const app = express();
const PORT = 3000;

// Security Middleware
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false,
}));

// Performance Middleware
app.use(compression());

// PostgreSQL Setup
const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgres://postgres:postgres@localhost:5432/postgres",
  connectionTimeoutMillis: 5000,
});

// In-memory fallback storage
const memoryStorage: Map<string, any> = new Map();
let useMemoryFallback = false;

// Create table if it doesn't exist
const createTableQuery = `
  CREATE TABLE IF NOT EXISTS reports (
    id SERIAL PRIMARY KEY,
    token VARCHAR(255) UNIQUE NOT NULL,
    enneagram VARCHAR(50),
    socionics VARCHAR(50),
    psychosophy VARCHAR(50),
    mbti VARCHAR(50),
    tritype VARCHAR(50),
    wing VARCHAR(50),
    big_five VARCHAR(50),
    temperament VARCHAR(100),
    alignment VARCHAR(100),
    rarity VARCHAR(50),
    radar_data TEXT,
    report_free TEXT,
    paid BOOLEAN DEFAULT FALSE,
    paid_compatibility BOOLEAN DEFAULT FALSE,
    paid_at VARCHAR(255),
    paid_compatibility_at VARCHAR(255),
    payment_id VARCHAR(255),
    payment_id_compatibility VARCHAR(255),
    report_content TEXT,
    compatibility_content TEXT,
    insight TEXT,
    email VARCHAR(255),
    final_scores TEXT,
    metadata TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
`;

// Test connection and create table
const initDb = async () => {
  if (!process.env.DATABASE_URL) {
    console.warn("WARNING: DATABASE_URL is not set. Defaulting to localhost Postgres.");
  }
  
  try {
    const client = await pool.connect();
    try {
      await client.query(createTableQuery);
      
      const columns = [
        ['mbti', 'VARCHAR(50)'],
        ['tritype', 'VARCHAR(50)'],
        ['wing', 'VARCHAR(50)'],
        ['big_five', 'VARCHAR(50)'],
        ['temperament', 'VARCHAR(100)'],
        ['alignment', 'VARCHAR(100)'],
        ['rarity', 'VARCHAR(50)'],
        ['radar_data', 'TEXT'],
        ['final_scores', 'TEXT'],
        ['metadata', 'TEXT']
      ];
      
      for (const [col, type] of columns) {
        try {
          await client.query(`ALTER TABLE reports ADD COLUMN IF NOT EXISTS ${col} ${type}`);
        } catch (e) {
          // Ignore if column already exists
        }
      }
      
      console.log('Connected to PostgreSQL and verified table schema');
    } finally {
      client.release();
    }
  } catch (err: any) {
    console.error('PostgreSQL Connection Failed:', err.message);
    console.warn('FALLBACK: Using in-memory storage. Data will be lost on server restart.');
    useMemoryFallback = true;
  }
};

initDb();

// Helper for DB operations
const dbQuery = async (text: string, params?: any[]) => {
  if (useMemoryFallback) {
    // Basic mock for common queries
    if (text.trim().startsWith("INSERT INTO reports")) {
      const report = {
        token: params![0],
        enneagram: params![1],
        socionics: params![2],
        psychosophy: params![3],
        report_free: params![4],
        paid: params![5],
        mbti: params![6],
        tritype: params![7],
        wing: params![8],
        big_five: params![9],
        temperament: params![10],
        alignment: params![11],
        rarity: params![12],
        created_at: new Date()
      };
      memoryStorage.set(report.token, report);
      return { rows: [report] };
    }
    
    if (text.trim().startsWith("SELECT * FROM reports WHERE token = $1")) {
      const report = memoryStorage.get(params![0]);
      return { rows: report ? [report] : [] };
    }
    
    if (text.trim().startsWith("UPDATE reports SET")) {
      const token = params![params!.length - 1];
      const report = memoryStorage.get(token);
      if (report) {
        // Simple update logic for the specific fields used in the app
        if (text.includes("payment_id = $1")) report.payment_id = params![0];
        if (text.includes("payment_id_compatibility = $1")) report.payment_id_compatibility = params![0];
        if (text.includes("paid = true")) {
          report.paid = true;
          report.paid_at = params![0];
          if (params!.length > 2) report.email = params![1];
        }
        if (text.includes("paid_compatibility = true")) {
          report.paid_compatibility = true;
          report.paid_compatibility_at = params![0];
        }
        if (text.includes("report_content = $1")) {
          report.report_content = params![0];
          report.insight = params![1];
          report.radar_data = params![2];
        }
        if (text.includes("compatibility_content = $1")) {
          report.compatibility_content = params![0];
        }
        memoryStorage.set(token, report);
        return { rows: [report] };
      }
      return { rows: [] };
    }
    
    return { rows: [] };
  }
  return pool.query(text, params);
};

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// --- API Routes ---

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", db: "postgres" });
});

// 1. Create initial report record
app.post("/api/reports", async (req, res) => {
  const { enneagram, socionics, psychosophy, report_free, final_scores, metadata } = req.body;
  const token = nanoid(12);

  try {
    const query = `
      INSERT INTO reports (
        token, enneagram, socionics, psychosophy, report_free, paid,
        mbti, tritype, wing, big_five, temperament, alignment, rarity,
        final_scores, metadata
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
      RETURNING *
    `;
    
    // Correlation logic based on Enneagram + Instinct
    const subtype = enneagram; // e.g. "SP1"
    const arch = ARCHETYPES_DATA[subtype] || {};
    
    const values = [
      token, 
      enneagram, 
      arch.socio || socionics, 
      arch.psychosophy || psychosophy, 
      report_free, 
      false,
      arch.mbti || null,
      arch.tritype || null,
      arch.wing || null,
      arch.bigFive || null,
      arch.temperament || null,
      arch.alignment || null,
      arch.rarity || null,
      typeof final_scores === 'object' ? JSON.stringify(final_scores) : final_scores,
      typeof metadata === 'object' ? JSON.stringify(metadata) : metadata
    ];
    const result = await dbQuery(query, values);
    res.json(result.rows[0]);
  } catch (error) {
    console.error("Database Error:", error);
    res.status(500).json({ error: "Failed to create report" });
  }
});

// 2. Get report by token
app.get("/api/reports/:token", async (req, res) => {
  const { token } = req.params;

  try {
    const query = "SELECT * FROM reports WHERE token = $1";
    const result = await dbQuery(query, [token]);
    const data = result.rows[0];

    if (!data) {
      return res.status(404).json({ error: "Report not found" });
    }

    // If report is not paid, check if there's a pending payment
    if (!data.paid && data.payment_id) {
      const shopId = process.env.YOOMONEY_SHOP_ID;
      const secretKey = process.env.YOOMONEY_SECRET_KEY;
      
      if (shopId && secretKey) {
        try {
          const response = await axios.get(
            `https://api.yookassa.ru/v3/payments/${data.payment_id}`,
            {
              auth: {
                username: shopId,
                password: secretKey,
              },
            }
          );
          
          if (response.data.status === "succeeded") {
            const updateQuery = `
              UPDATE reports 
              SET paid = true, paid_at = $1 
              WHERE token = $2 
              RETURNING *
            `;
            const updateResult = await dbQuery(updateQuery, [new Date().toISOString(), token]);
            if (updateResult.rows[0]) return res.json(updateResult.rows[0]);
          }
        } catch (e) {
          console.error("Payment status check failed:", e);
        }
      }
    }

    res.json(data);
  } catch (error) {
    console.error("Database Error:", error);
    res.status(500).json({ error: "Failed to fetch report" });
  }
});

// 3. Create ЮMoney Payment
app.post("/api/payments/create", async (req, res) => {
  const { token, amount, type } = req.body;
  
  const shopId = process.env.YOOMONEY_SHOP_ID;
  const secretKey = process.env.YOOMONEY_SECRET_KEY;

  if (!shopId || !secretKey) {
    return res.status(500).json({ error: "Payment configuration missing" });
  }

  try {
    const description = type === 'compatibility' ? "Deep Compatibility Analysis" : "Psychological Report - Voile";
    
    const response = await axios.post(
      "https://api.yookassa.ru/v3/payments",
      {
        amount: {
          value: amount.toFixed(2),
          currency: "RUB",
        },
        capture: true,
        confirmation: {
          type: "redirect",
          return_url: `${process.env.APP_URL}/report/${token}?payment=success`,
        },
        description: description,
        metadata: {
          token: token,
          type: type || 'report'
        },
      },
      {
        headers: {
          "Idempotence-Key": nanoid(),
          "Content-Type": "application/json",
        },
        auth: {
          username: shopId,
          password: secretKey,
        },
      }
    );

    const updateField = type === 'compatibility' ? 'payment_id_compatibility' : 'payment_id';
    const query = `UPDATE reports SET ${updateField} = $1 WHERE token = $2`;
    await dbQuery(query, [response.data.id, token]);

    res.json({ confirmation_url: response.data.confirmation.confirmation_url });
  } catch (error: any) {
    console.error("ЮMoney Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to create payment" });
  }
});

// 3.1 Promo Code Endpoint
app.post("/api/payments/promo", async (req, res) => {
  const { token, promoCode, type } = req.body;
  const PROMO_CODE = 'ANLUCHKA7';

  if (promoCode === PROMO_CODE) {
    try {
      if (type === 'compatibility') {
        const query = `
          UPDATE reports 
          SET paid_compatibility = true, paid_compatibility_at = $1 
          WHERE token = $2
          RETURNING *
        `;
        const result = await dbQuery(query, [new Date().toISOString(), token]);
        return res.json({ success: true, report: result.rows[0] });
      } else {
        const query = `
          UPDATE reports 
          SET paid = true, paid_at = $1 
          WHERE token = $2
          RETURNING *
        `;
        const result = await dbQuery(query, [new Date().toISOString(), token]);
        return res.json({ success: true, report: result.rows[0] });
      }
    } catch (error) {
      console.error("Promo Code DB Error:", error);
      return res.status(500).json({ error: "Failed to apply promo code" });
    }
  } else {
    return res.status(400).json({ error: "Invalid promo code" });
  }
});

// 4. ЮMoney Webhook
app.post("/api/payments/webhook", async (req, res) => {
  const event = req.body;
  
  if (event.type === "notification" && event.event === "payment.succeeded") {
    const payment = event.object;
    const token = payment.metadata?.token;
    const type = payment.metadata?.type;

    if (token) {
      try {
        if (type === 'compatibility') {
          const query = `
            UPDATE reports 
            SET paid_compatibility = true, paid_compatibility_at = $1 
            WHERE token = $2
          `;
          await dbQuery(query, [new Date().toISOString(), token]);
        } else {
          const query = `
            UPDATE reports 
            SET paid = true, paid_at = $1, email = $2 
            WHERE token = $3
          `;
          const email = payment.receipt?.email || payment.customer?.email || null;
          await dbQuery(query, [new Date().toISOString(), email, token]);
        }
      } catch (error) {
        console.error("Webhook DB Update Error:", error);
      }
    }
  }

  res.sendStatus(200);
});

// 5. Generate full report (called after payment)
app.post("/api/reports/:token/generate", async (req, res) => {
  const { token } = req.params;

  try {
    const query = "SELECT * FROM reports WHERE token = $1";
    const result = await dbQuery(query, [token]);
    const report = result.rows[0];

    if (!report) return res.status(404).json({ error: "Report not found" });
    if (!report.paid) return res.status(403).json({ error: "Report not paid" });

    // If already generated, return it
    if (report.report_content && report.insight) {
      return res.json({ report: report.report_content, insight: report.insight });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
    const response = await ai.models.generateContent({
      model: "gemini-3.1-pro-preview",
      config: {
        systemInstruction: `You are a world-class psychotherapist, expert in Enneagram (Naranjo/Ichazo), Socionics (Gulenko/Augusta), and Psychosophy (Afanasyev). 
        Your task is to generate an EXTREMELY detailed, deep, and personalized psychological report. 
        The report must be massive, equivalent to 5 pages of A4 text (approx 3000-4000 words).
        Use a professional, clinical, yet evocative and slightly provocative tone. Avoid generic behavioral descriptions. Focus on psychodynamics, defense mechanisms, and the "ontological void".
        
        The report MUST be structured into exactly 40+ distinct thematic sections.
        
        PART 1: CORE ARCHITECTURE (Sections 1-5)
        - Type Label: A sharp, defining phrase.
        - Rarity Index: Statistical rarity of this specific subtype combination.
        - Personality Radar: 8 parameters (Logic, Ethics, Intuition, Sensing, Volition, Emotion, Physics, Logic-P).
        - Typological Synthesis: How Enneagram, Socionics, and Psychosophy interact to create a unique neurosis.
        - Dominant Function Analysis: Deep dive into the 1st function of Psychosophy.
        
        PART 2: THE PSYCHODYNAMIC PORTRAIT (Sections 6-15)
        - The Ontological Void: What is the core "lack" this personality tries to fill?
        - Main Life Pattern: The recurring script.
        - Blind Spot (The Scotoma): What the ego refuses to see.
        - Archetype under Stress (Disintegration): Detailed behavioral and internal shift.
        - Archetype in Resource (Integration): The path to health.
        - Basic Fear and Basic Desire: The engine of the personality.
        - Mask vs Reality: The social persona vs the hidden self.
        - Childhood Wound (Naranjo): The specific fixation point in childhood and how it became a survival strategy.
        - The Inner Critic: A direct, harsh quote of the internal dialogue.
        - Defense Mechanism: Detailed analysis of the primary defense (e.g., Reaction Formation, Isolation of Affect).
        
        PART 3: SOMATIC AND ARCHETYPAL LAYERS (Sections 16-20)
        - Body and Type: Where tension is held, typical posture, psychosomatic vulnerabilities.
        - Inner Subpersonalities: 3 distinct internal characters (e.g., 'The Punisher', 'The Orphan', 'The Architect').
        - Jungian Archetype: The dominant collective archetype ruling the unconscious.
        - Shadow Analysis: The most repressed traits and how they "leak" out.
        - Somatic Release: How to release the specific physical tension of this type.
        
        PART 4: RELATIONAL DYNAMICS AND ATTACHMENT (Sections 21-27)
        - Quadra Compatibility: Socionics perspective on social environment.
        - Toxic Attraction: Why they are drawn to specific destructive partners.
        - Ideal Partner: The structure that provides genuine growth, not just comfort.
        - Attachment Style: Anxious, Avoidant, or Disorganized patterns.
        - Love Language: How they express and need to receive love.
        - Conflict Style: Fight, flight, freeze, or fawn in intimacy.
        - Relationship Scenario: The typical "movie" of their relationships from start to finish.
        
        PART 5: CAREER, POWER, AND MONEY (Sections 28-34)
        - Career Profile: Best environments for this specific structure.
        - Zones of Genius: Where they are truly irreplaceable.
        - Career Traps: Typical ways they stall their own progress.
        - Relationship with Money: Fear, greed, avoidance, or control.
        - Decision Making Style: Logic vs Emotion vs Body vs Time.
        - Relationship with Power: Patterns with authority and subordinates.
        - Success Sabotage: The specific "glass ceiling" they create for themselves.
        
        PART 6: EXISTENTIAL AND SPIRITUAL DEVELOPMENT (Sections 35-40+)
        - Three Growth Points: Specific, actionable psychological shifts.
        - Shadow Work Exercises: 3 deep journaling or meditative tasks.
        - The "One Practice": A daily somatic or cognitive task for this type.
        - Current Life Phase: Analysis of where they are in the cycle of destruction/integration.
        - The Question that Changes Everything: The one intimate question they are afraid to answer.
        - Letter from your Shadow: A first-person message from the repressed self.
        
        Format the output as JSON with three fields: 
        1. "report" (Markdown string, must be VERY LONG and detailed, minimum 3000 words)
        2. "insight" (string, the unique surgical insight)
        3. "radarData" (array of 8 objects: { "subject": string, "value": number })`
      },
      contents: `User Profile: 
      Enneagram: ${report.enneagram}
      Socionics: ${report.socionics}
      Psychosophy: ${report.psychosophy}
      MBTI: ${report.mbti}
      Tritype: ${report.tritype}
      Wing: ${report.wing}
      Big Five: ${report.big_five}
      Temperament: ${report.temperament}
      Alignment: ${report.alignment}
      Rarity: ${report.rarity}
      
      Initial assessment: ${report.report_free}.
      
      Generate the full detailed report (minimum 3000 words) with all 40+ sections and the unique key insight. 
      The report MUST be in ${req.query.lang === 'ru' ? 'Russian' : 'English'}.`
    });

    let content;
    try {
      // Try to parse JSON from the response
      const text = response.text.replace(/```json|```/g, "").trim();
      content = JSON.parse(text);
    } catch (e) {
      // Fallback if AI doesn't return perfect JSON
      content = {
        report: response.text,
        insight: "Your deepest fear is not that you are weak, but that you are powerful beyond measure."
      };
    }

    const updateQuery = `
      UPDATE reports 
      SET report_content = $1, insight = $2, radar_data = $3
      WHERE token = $4
    `;
    await dbQuery(updateQuery, [content.report, content.insight, JSON.stringify(content.radarData), token]);

    res.json({ report: content.report, insight: content.insight, radarData: content.radarData });
  } catch (error) {
    console.error("AI Generation Error:", error);
    res.status(500).json({ error: "Failed to generate report" });
  }
});

// 6. Generate Compatibility Analysis
app.post("/api/reports/:token/compatibility", async (req, res) => {
  const { token } = req.params;
  
  try {
    const query = "SELECT * FROM reports WHERE token = $1";
    const result = await dbQuery(query, [token]);
    const report = result.rows[0];

    if (!report) return res.status(404).json({ error: "Report not found" });
    if (!report.paid_compatibility) return res.status(403).json({ error: "Compatibility not paid" });

    // If already generated, return it
    if (report.compatibility_content) return res.json({ compatibility: report.compatibility_content });

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-latest",
      config: {
        systemInstruction: "You are a world-class expert in Enneagram, Socionics, and Psychosophy. Your task is to provide a deep compatibility analysis."
      },
      contents: `
        User Type: Enneagram ${report.enneagram}, Socionics ${report.socionics}, Psychosophy ${report.psychosophy}.
        Provide a deep compatibility analysis for this type. 
        Focus on:
        1. Interaction with other Enneagram types.
        2. Relationship blind spots.
        3. Communication styles.
        4. Growth in partnership.
        
        Format as Markdown. Use professional, insightful tone.
      `
    });

    const compatibility = response.text;

    const updateQuery = "UPDATE reports SET compatibility_content = $1 WHERE token = $2";
    await dbQuery(updateQuery, [compatibility, token]);

    res.json({ compatibility });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "Failed to generate compatibility analysis" });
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
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
