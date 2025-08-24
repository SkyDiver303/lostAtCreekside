import {
  db,
  auth,
  collection,
  addDoc,
  /*
  ref,
  uploadBytes,
  getDownloadURL,
  storage,*/
} from "../firebase.js";

export const lostItemSubmission = async (
  itemName,
  itemDescription,
  itemType,
  itemLocation,
  itemDate,
  //itemImage,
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

    // Prepare lost item data
    const lostItemData = {
      userId: user.uid,
      itemName,
      itemDescription,
      itemType,
      itemLocation,
      itemDate,
      itemColor,
      itemBrand,
      itemTime,
      additionalDetails,
      //itemImageUrl: null, 
    };

    /* DO IMAGE UPLOAD LATER?
    if (itemImage) {
      // Create a storage reference with a unique path (e.g., using user ID and timestamp)
      const storageRef = ref(storage, `lostItems/${user.uid}/${Date.now()}_${itemImage.name}`);
      
      // Upload the image to Firebase Storage
      await uploadBytes(storageRef, itemImage);
      
      // Get the download URL of the uploaded image
      const imageUrl = await getDownloadURL(storageRef);
      
      // Update the lostItemData with the image URL
      lostItemData.itemImageUrl = imageUrl;
    }
    */
    // Save to Firestore
    const lostItemsCollection = collection(db, "lostItems");
    await addDoc(lostItemsCollection, lostItemData);

    return {
      success: true,
      message: "Lost item reported successfully",
    };
  } catch (error) {
    console.error("Error reporting lost item:", error);
    return {
      success: false,
      message: `Failed to report lost item: ${error.message}`,
    };
  }
};
