import { db, auth, collection, addDoc } from "../firebase.js";

export const mail = async (message, receiverId, itemId) => {
  try {
    const user = auth.currentUser;
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to send a message",
      };
    }
    const messageCollection = collection(db, `message`);
    // Prepare message data
    const messageData = {
      message,
      writerId: user.uid,
      receiverId,
      itemId,
      reading: false,
    };
    await addDoc(messageCollection, messageData);
    return { success: true, message: "Message sent successfully!" };
  } catch (error) {
    console.error("Error sending message: ", error);
    return { success: false, message: "Failed to send message." };
  }
};
