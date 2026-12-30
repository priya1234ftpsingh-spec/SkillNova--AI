import "dotenv/config";
import Groq from "groq-sdk/index.js";
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export default groq;