import {
  db,
  auth,
  collection,
  addDoc,
  /* ref, uploadBytes, getDownloadURL, storage, */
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
  itemColor,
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
    const itemsCollection = collection(db, `items`);
    // Prepare lost item data
    const itemData = {
      userId: user.uid,
      itemName,
      itemDescription,
      itemType,
      itemLocation,
      itemDate,
      itemImage: null,
      itemColor,
      itemBrand: itemBrand || null, // Optional field
      itemTime,
      additionalDetails: additionalDetails || null, // Ensure no undefined values
      submissionStatus: "pending",
      itemStatus: submissionType, // Dynamic based on submissionType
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
    const itemId = docRef.id; // Get the ID of the newly created document

    return {
      success: true,
      message: `${submissionType} item reported successfully`,
      itemId, // Include the item ID in the response
      submissionMade: submissionMade({ itemId, itemName }), // Pass itemId and itemName to submissionMade
    };
  } catch (error) {
    console.error(`Error reporting ${submissionType} item:`, error);
    return {
      success: false,
      message: `Failed to report ${submissionType} item: ${error.message}`,
    };
  }
};