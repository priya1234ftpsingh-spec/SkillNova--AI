import mongoose from "mongoose";
import Conversation from "../models/conversation.js";
import Message from "../models/message.js";
import groq from "../config/groq.js";

const GROQ_MODEL = "openai/gpt-oss-20b";
const SYSTEM_PROMPT = `
You are SkillNova, a professional AI assistant for learning, coding, and interview preparation.

Always answer in clean Markdown format.

Rules:
- Use headings (# and ##)
- Use bullet points
- Use numbered lists when needed
- Use **bold** for important words
- Use fenced code blocks (\`\`\`language) for programming examples
- Keep answers well structured, accurate, and easy to read.
`.trim();

// Send Message (supports multi-turn conversation memory)
export const sendMessage = async (req, res) => {
  try {
    const { text, conversationId } = req.body;
    const cleanText = text?.trim();

    if (!cleanText) {
      return res.status(400).json({
        error: "Message cannot be empty",
      });
    }

    let conversation = null;

    // Look up existing conversation only if ID is a valid ObjectId
    if (conversationId && mongoose.Types.ObjectId.isValid(conversationId)) {
      conversation = await Conversation.findById(conversationId);
    }

    // Create a new conversation if none found
    if (!conversation) {
      const title =
        cleanText.length > 40 ? `${cleanText.slice(0, 40)}...` : cleanText;
      conversation = await Conversation.create({ title });
    }

    // Load recent conversation history BEFORE saving the new message
    // so the AI remembers prior turns in the same chat
    const recentMessages = await Message.find({
      conversationId: conversation._id,
    })
      .sort({ createdAt: -1 })
      .limit(12)
      .lean();

    const historyForModel = recentMessages.reverse().map((msg) => ({
      role: msg.sender === "user" ? "user" : "assistant",
      content: msg.text,
    }));

    // Save user message
    await Message.create({
      conversationId: conversation._id,
      sender: "user",
      text: cleanText,
    });

    // Ask Groq AI
    console.log(`Calling Groq model: ${GROQ_MODEL}`);
    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...historyForModel,
        { role: "user", content: cleanText },
      ],
    });

    const botReply =
      completion.choices?.[0]?.message?.content ||
      "Sorry, I could not generate a response right now.";

    // Save bot message
    await Message.create({
      conversationId: conversation._id,
      sender: "bot",
      text: botReply,
    });

    // Bump updatedAt so active conversation moves to top of history
    conversation.updatedAt = new Date();
    await conversation.save();

    res.status(200).json({
      conversationId: conversation._id,
      title: conversation.title,
      botMessage: botReply,
    });
  } catch (error) {
    console.error("sendMessage error:", error);

    res.status(500).json({
      error: "Failed to generate AI response. Please check server logs and database connection.",
    });
  }
};

// Get all conversations (latest updated first)
export const getHistory = async (req, res) => {
  try {
    const conversations = await Conversation.find().sort({ updatedAt: -1 });
    res.status(200).json(conversations);
  } catch (error) {
    console.error("getHistory error:", error);
    res.status(500).json({
      error: "Unable to fetch chat history",
    });
  }
};

// Get all messages for one conversation (so users can reopen past chats)
export const getConversationMessages = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid conversation ID" });
    }

    const conversation = await Conversation.findById(id);
    if (!conversation) {
      return res.status(404).json({ error: "Conversation not found" });
    }

    const messages = await Message.find({ conversationId: id }).sort({
      createdAt: 1,
    });

    res.status(200).json({ conversation, messages });
  } catch (error) {
    console.error("getConversationMessages error:", error);
    res.status(500).json({
      error: "Unable to load conversation messages",
    });
  }
};

// Delete a conversation and all its messages (cascade delete)
export const deleteConversation = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid conversation ID" });
    }

    await Message.deleteMany({ conversationId: id });
    await Conversation.findByIdAndDelete(id);

    res.status(200).json({
      message: "Conversation deleted successfully",
    });
  } catch (error) {
    console.error("deleteConversation error:", error);
    res.status(500).json({
      error: "Delete failed",
    });
  }
};
