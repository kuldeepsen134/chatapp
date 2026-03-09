import { Request, Response } from "express";
import admin from "firebase-admin";

import { ChatMember } from "../models/chat";
import { handleError, handleResponse } from "../utils/helper";
import { firestore } from "../configs/firebase";

export const createChat = async (req: Request, res: Response) => {
  try {
    const { chatId, userId } = req.body;
    const chatMember = await ChatMember.create({});

    await ChatMember.bulkCreate([
      { chatId: chatMember.id, userId },
      { chatId: chatMember.id, userId },
    ]);

    handleResponse(
      res,
      201,
      chatMember,
      "Chat member created successfully",
      true,
    );
  } catch (error: any) {
    handleError(res, error, 500, false);
  }
};

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { chatId } = req.params as { chatId: string };
    const { senderId, message } = req.body;

    const messageRef = firestore
      .collection("chats")
      .doc(chatId)
      .collection("messages")
      .doc();

    await messageRef.set({
      senderId: senderId,
      message,
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
      readBy: [senderId],
    });

    handleResponse(
      res,
      200,
      { messageId: messageRef.id },
      "Message sent successfully",
      true,
    );
  } catch (error: any) {
    handleError(res, error, 500, false);
  }
};

export const getMessages = async (req: Request, res: Response) => {
  try {
    const { chatId } = req.params as { chatId: string };

    const messagageData =await firestore
      .collection("chats")
      .doc(chatId)
      .collection("messages")
      .orderBy("timestamp", "asc")
      .get();

    const messages = messagageData.docs.map((doc: any) => ({
      id: doc.id,
      ...doc.data(),
    }));

    handleResponse(
      res,
      200,
      messages,
      "Messages retrieved successfully",
      false,
    );
  } catch (error: any) {
    handleError(res, error, 500, true);
  }
};

export const markAsRead = async (req: Request, res: Response) => {
  try {
    const { chatId, messageId } = req.params as { chatId: string; messageId: string };
    const { userId } = req.body;

    const messageRef = firestore
      .collection("chats")
      .doc(chatId)
      .collection("messages")
      .doc();
  } catch (error: any) {
    handleError(res, error, 500, true);
  }
};
