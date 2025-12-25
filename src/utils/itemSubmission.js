import {
  db,
  auth,
  collection,
  addDoc,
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
  itemColors,        // Now an array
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
      itemImage: null, // You'll add image upload later
      itemColors: itemColors, // Save as array directly
      itemBrand: itemBrand || null,
      itemTime,
      additionalDetails: additionalDetails || null,
      submissionStatus: "pending",
      itemStatus: submissionType,
    };
    /* DO IMAGE UPLOAD LATER?
    if (itemImage) {
      // Create a storage reference with a unique path (e.g., using user ID and timestamp)
      const storageRef = ref(storage, `${submissionType}Items/${user.uid}/${Date.now()}_${itemImage.name}`);
      
      // Upload the image to Firebase Storage
      await uploadBytes(storageRef, itemImage);
      
      // Get the download URL of the uploaded image
      const imageUrl = await getDownloadURL(storageRef);
      
      // Update the lostItemData with the image URL
      itemData.itemImageUrl = imageUrl;
    }
    */
    // Save to Firestore and get the document reference
const docRef = await addDoc(itemsCollection, itemData);
    const itemId = docRef.id;

    // Optional: Notify admin or trigger message
    submissionMade({ itemId, itemName });

    return {
      success: true,
      message: `${submissionType.charAt(0).toUpperCase() + submissionType.slice(1)} item reported successfully!`,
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