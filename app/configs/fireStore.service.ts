// import { firestore } from "firebase-admin";

// export const sendMessageFireStore = async (
//   chatId: string,
//   senderId: number,
//   message: string,
// ) => {
//   try {
//     const messageRef = firestore
//       .collection("chats")
//       .doc(chatId)
//       .collection("messages")
//       .doc();
//     await messageRef.set({
//       senderId,
//       message,
//       timestamp: firestore.FieldValue.serverTimestamp(),
//     });

//     return messageRef.id;
//   } catch (error: any) {
//     throw new Error(`Failed to send message: ${error.message}`);
//   }
// };
