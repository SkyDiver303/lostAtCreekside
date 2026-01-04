import {
  db,
  auth,
  collection,
  addDoc,
  storage,
  ref,
  uploadBytes,
  getDownloadURL,
} from "../firebase.js";
import { submissionMade } from "../utils/message.js";

export const itemSubmission = async (
  submissionType,
  itemName,
  itemDescription,
  itemType,
  itemLocation,
  itemDate,
  itemImage,
  itemColors,
  itemBrand,
  itemTime,
  additionalDetails
) => {
  try {
    const user = auth.currentUser;
    if (!user) {
      return {
        success: false,
        message: "You must be signed in to report a lost item",
      };
    }

    const itemsCollection = collection(db, "items");

    const itemData = {
      userId: user.uid,
      itemName,
      itemDescription,
      itemType,
      itemLocation,
      itemDate,
      itemImageUrl: null,
      itemColors: itemColors,
      itemBrand: itemBrand || null,
      itemTime,
      additionalDetails: additionalDetails || null,
      submissionStatus: "pending",
      itemStatus: submissionType,
    };

    if (itemImage) {;
      const fileExtension = itemImage.name.split(".").pop();
      const fileName = `${Date.now()}_${Math.random()
        .toString(36)
        .substring(2, 8)}.${fileExtension}`;
      const storagePath = `${submissionType}Items/${user.uid}/${fileName}`;
      const storageRef = ref(storage, storagePath);

      await uploadBytes(storageRef, itemImage);
      const imageUrl = await getDownloadURL(storageRef);

      itemData.itemImageUrl = imageUrl;
    }

    // Save to Firestore and get the document reference
    const docRef = await addDoc(itemsCollection, itemData);
    const itemId = docRef.id;

    // Optional: Notify admin or trigger message
    submissionMade({ itemId, itemName });

    return {
      success: true,
      message: `${
        submissionType.charAt(0).toUpperCase() + submissionType.slice(1)
      } item reported successfully!`,
      itemId,
    };
  } catch (error) {
    console.error(`Error reporting ${submissionType} item:`, error);
    return {
      success: false,
      message: `Failed to report item: ${error.message}`,
    };
  }
};
