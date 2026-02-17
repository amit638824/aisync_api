import OpenAI from "openai";
import { createResponse } from "../utils/createResponse.js";
import { env } from "../config/env.js";

const openai = new OpenAI({
  apiKey: env.OPENAI_API_KEY,
});

export const ChatController = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return createResponse(res, {
        statusCode: 400,
        success: false,
        message: "Message is required",
        error: true,
      });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a helpful assistant for an admin dashboard application.",
        },
        {
          role: "user",
          content: message,
        },
      ],
    });

    const reply = completion.choices[0].message.content;

    return createResponse(res, {
      statusCode: 200,
      message: "Chat response generated",
      data: {
        userMessage: message,
        botReply: reply,
        userId: req.user?.id || null,
      },
    });
  } catch (err) {
    console.error("Chat Error:", err);

    return createResponse(res, {
      statusCode: 500,
      success: false,
      message: "Internal server error",
      data: err.message,
      error: true,
    });
  }
};
