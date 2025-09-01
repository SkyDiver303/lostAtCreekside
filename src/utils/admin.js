// admin.js
import { db, doc, updateDoc } from "../firebase.js";

/**
 * Updates the submissionStatus of a specific item
 * @param {string} itemId - The ID of the item to update
 * @param {string} newStatus - The new submissionStatus (approved, disapproved, pending)
 * @returns {Promise<void>}
 */
export async function updateSubmissionStatus(itemId, newStatus) {
  if (!itemId || !newStatus) throw new Error("Missing parameters to update submission status");

  const itemRef = doc(db, "items", itemId);
  await updateDoc(itemRef, { submissionStatus: newStatus });
}
