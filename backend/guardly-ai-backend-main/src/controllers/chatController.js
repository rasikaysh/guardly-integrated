const ChatHistory = require("../models/ChatHistory");
const ThreatEvent = require("../models/ThreatEvent");
const groqService = require("../services/groqService");
const { updateUserProfile } = require("../services/riskEngine");

const normalizeCategory = (risk) => {
  const r = String(risk || "")
    .toLowerCase()
    .replace(/[^a-z_ ]/g, " ")
    .trim();

  if (!r) return "phishing";
  if (r.includes("phish")) return "phishing";
  if (r.includes("malware") || r.includes("virus") || r.includes("trojan")) return "malware";
  if (r.includes("scam") || r.includes("fraud") || r.includes("upi")) return "scam";
  if (r.includes("leak") || r.includes("breach") || r.includes("data")) return "data_leak";
  if (r.includes("social")) return "social_engineering";
  return "phishing";
};

const chat = async (req, res) => {
  try {
    const { message, userId, sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({ error: "sessionId required" });
    }

    if (!userId) {
      return res.status(400).json({ error: "userId required" });
    }

    const ai = await groqService.analyzeMessage(message);

    try {
      await ChatHistory.create({
        userId,
        sessionId,
        message,
        aiResult: ai
      });
    } catch (dbErr) {
      console.error("ChatHistory save failed (continuing):", dbErr);
    }

    try {
      if (ai.severity && ai.severity !== "None") {

        const formattedSeverity =
          ai.severity.charAt(0).toUpperCase() +
          ai.severity.slice(1).toLowerCase();

        const likelihood = Number(ai.likelihood) || 0;
        const impactScore = Number(ai.impactScore) || 0;

        const calculatedRisk = Math.min(10, likelihood * impactScore);

        await ThreatEvent.create({
          userId,
          sourceType: "chat",
          category: normalizeCategory(ai.risk),
          severity: formattedSeverity,
          likelihood,
          impact: impactScore,
          riskLevel: calculatedRisk,
          description: message
        });

        await updateUserProfile(userId);
      }
    } catch (riskError) {
      console.error("Risk Engine Error:", riskError);
    }

    res.json(ai);

  } catch (err) {
    console.error("Chat Controller Error:", err);
    res.status(500).json({ error: "AI processing failed" });
  }
};

module.exports = { chat };
