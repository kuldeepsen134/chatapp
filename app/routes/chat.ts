import express from "express";
import { createChat, getMessages, sendMessage } from "../controllers/chat";

const router = express.Router();

router.post("/chats/create", createChat);
router.post("/chats/:chatId/message/send", sendMessage);
router.post("/chats/:chatId/messages", getMessages);

export default router;
