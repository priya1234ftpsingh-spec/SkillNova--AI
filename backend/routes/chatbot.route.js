import express from "express";

import {
  sendMessage,
  getHistory,
  getConversationMessages,
  deleteConversation,
} from "../controllers/chatbotMsg.js";
const router = express.Router();

router.post("/message", sendMessage);
router.get("/history", getHistory);
router.get("/history/:id", getConversationMessages);
router.delete("/history/:id", deleteConversation);

export default router;