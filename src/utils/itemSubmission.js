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

/**
 * Creates a thumbnail from an image file using canvas.
 * @param {File} imageFile - The original image file
 * @param {number} maxSize - Maximum dimension for thumbnail (default: 300px)
 * @returns {Promise<Blob>} - The thumbnail as a Blob
 */
const createThumbnail = async (imageFile, maxSize = 300) => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    img.onload = () => {
      // Calculate new dimensions while maintaining aspect ratio
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > maxSize) {
          height = Math.round((height * maxSize) / width);
          width = maxSize;
        }
      } else {
        if (height > maxSize) {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }
      }

      canvas.width = width;
      canvas.height = height;

      // Draw and compress
      ctx.drawImage(img, 0, 0, width, height);

      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error("Failed to create thumbnail blob"));
          }
        },
        "image/jpeg",
        0.7 // 70% quality for thumbnails
      );
    };

    img.onerror = () => {
      reject(new Error("Failed to load image for thumbnail"));
    };

    // Create object URL from file
    img.src = URL.createObjectURL(imageFile);
  });
};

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
      itemThumbnailUrl: null, // New field for thumbnail
      itemColors: itemColors,
      itemBrand: itemBrand || null,
      itemTime,
      additionalDetails: additionalDetails || null,
      submissionStatus: "pending",
      itemStatus: submissionType,
      createdAt: new Date().toISOString(), // Add timestamp for better sorting
    };

    if (itemImage) {
      const timestamp = Date.now();
      const randomStr = Math.random().toString(36).substring(2, 8);
      const fileExtension = itemImage.name.split(".").pop();
      const baseName = `${timestamp}_${randomStr}`;

      // Upload full-size image
      const fullSizePath = `${submissionType}Items/${user.uid}/${baseName}.${fileExtension}`;
      const fullSizeRef = ref(storage, fullSizePath);
      await uploadBytes(fullSizeRef, itemImage);
      const imageUrl = await getDownloadURL(fullSizeRef);
      itemData.itemImageUrl = imageUrl;

      // Create and upload thumbnail
      try {
        const thumbnailBlob = await createThumbnail(itemImage, 300);
        const thumbnailPath = `${submissionType}Items/${user.uid}/thumbnails/${baseName}_thumb.jpg`;
        const thumbnailRef = ref(storage, thumbnailPath);
        await uploadBytes(thumbnailRef, thumbnailBlob);
        const thumbnailUrl = await getDownloadURL(thumbnailRef);
        itemData.itemThumbnailUrl = thumbnailUrl;
      } catch (thumbError) {
        console.warn("Thumbnail creation failed, using full image:", thumbError);
        // Fallback: use full image URL as thumbnail
        itemData.itemThumbnailUrl = imageUrl;
      }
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
