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
      messageType: "userMessage",
      message,
      writerId: user.uid,
      receiverId,
      itemId,
      writerEmail: user.email,
      readState: false,
      timeStamp: new Date().toISOString(),
    };
    await addDoc(messageCollection, messageData);
    return { success: true, message: "Message sent successfully!" };
  } catch (error) {
    console.error("Error sending message: ", error);
    return { success: false, message: "Failed to send message." };
  }
};

export const submissionMade = async ({ itemId, itemName }) => {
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
      messageType: "submissionMade",
      receiverId: user.uid,
      itemName,
      itemId,
      readState: false,
      timeStamp: new Date().toISOString(),
    };

    await addDoc(messageCollection, messageData);
    return { success: true, message: "Message sent successfully!" };
  } catch (error) {
    console.error("Error sending message:", error);
    return {
      success: false,
      message: `Failed to send message: ${error.message}`,
    };
  }
};

export const statusMade = async ({itemId, itemName, newStatus, receiverId}) => {
  try {
        const user = auth.currentUser;
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to send a message",
      };
    }
     const messageCollection = collection(db, `message`);

     const messageData = {
      messageType: "statusMade",
      receiverId: receiverId,
      newStatus,
      itemName,
      itemId,
      readState: false,
      timeStamp: new Date().toISOString(),
     }
     await addDoc(messageCollection, messageData);
    return { success: true, message: "Message sent successfully!" };
  } catch (error) {
    console.error("Error sending message:", error);
    return {
      success: false,
      message: `Failed to send message: ${error.message}`,
    };
  }
}