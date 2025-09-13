import { db, doc, updateDoc } from "../firebase.js";
import { statusMade, itemStatus } from "../utils/message.js";
/**
 * Updates the submissionStatus of a specific item
 * @param {string} itemId - The ID of the item to update
 * @param {string} newStatus - The new submissionStatus (approved, disapproved, pending)
 * @returns {Promise<void>}
 */
export async function updateSubmissionStatus(itemId, newStatus, itemName, receiverId) {
  if (!itemId || !newStatus) throw new Error("Missing parameters to update submission status");

  const itemRef = doc(db, "items", itemId);
  statusMade({itemId, itemName ,newStatus, receiverId})
  await updateDoc(itemRef, { submissionStatus: newStatus });
}
export async function updateItemStatus(itemId, newItemStatus, itemName) {
  if (!itemId || !newItemStatus) throw new Error("Missing parameters to update submission status");

  const itemRef = doc(db, "items", itemId);
  itemStatus({itemId, itemName ,newItemStatus})
  await updateDoc(itemRef, { itemStatus: newItemStatus });
}