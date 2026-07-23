import Response from "../models/Response.js";

const clean = (value, max = 1200) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function createResponse(req, res, next) {
  try {
    const answer = clean(req.body.answer, 100);
    const message = clean(req.body.message, 1200);
    const visitorNote = clean(req.body.visitorNote, 120);
    const plan = req.body.plan || {};

    if (!answer) {
      return res.status(400).json({ success: false, message: "Please select a response." });
    }

    if (answer === "Custom response" && !message) {
      return res.status(400).json({
        success: false,
        message: "Please write your response before submitting.",
      });
    }

    const saved = await Response.create({
      answer,
      message,
      visitorNote,
      plan: {
        activity: clean(plan.activity, 40),
        preferredDate: clean(plan.preferredDate, 20),
        preferredTime: clean(plan.preferredTime, 20),
      },
    });

    return res.status(201).json({
      success: true,
      message: "Your response has been saved privately. Thank you for being honest.",
      id: saved._id,
    });
  } catch (error) {
    next(error);
  }
}

export async function getResponses(req, res, next) {
  try {
    const suppliedKey = req.header("x-admin-key");
    const adminKey = process.env.ADMIN_KEY;

    if (!adminKey || suppliedKey !== adminKey) {
      return res.status(401).json({ success: false, message: "Invalid private access key." });
    }

    const responses = await Response.find().sort({ createdAt: -1 }).lean();
    return res.json({ success: true, count: responses.length, responses });
  } catch (error) {
    next(error);
  }
}
