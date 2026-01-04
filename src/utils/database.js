import {
  db,
  collection,
  query,
  onSnapshot,
  where,
  limit,
  orderBy,
  startAfter,
  getDocs,
  getDoc,
  doc,
  getCountFromServer
} from "../firebase.js";

/**
 * Listen to approved items with server-side filtering and pagination.
 * This is the main query for the public Database page.
 *
 * @param {Object} options - Query options
 * @param {number} options.pageSize - Number of items per page (default: 20)
 * @param {string} options.itemStatus - Filter by status: 'lost', 'found', 'recovered', or null for all
 * @param {string} options.itemType - Filter by type or null for all
 * @param {string} options.itemLocation - Filter by location or null for all
 * @param {DocumentSnapshot} options.lastDoc - Last document for pagination (cursor)
 * @param {function} callback - Function to call with results { items, lastDoc, hasMore, totalCount }
 * @returns {function} - Unsubscribe function
 */
export const fetchApprovedItems = async ({
  pageSize = 20,
  itemStatus = null,
  itemType = null,
  itemLocation = null,
  lastDoc = null
} = {}) => {
  try {
    const itemsRef = collection(db, "items");

    // Build query constraints - always filter by approved status
    const constraints = [
      where("submissionStatus", "==", "approved"),
      orderBy("itemDate", "desc")
    ];

    // Add optional filters (server-side)
    if (itemStatus && itemStatus !== "All Statuses") {
      constraints.push(where("itemStatus", "==", itemStatus));
    }

    if (itemType) {
      constraints.push(where("itemType", "==", itemType));
    }

    if (itemLocation) {
      constraints.push(where("itemLocation", "==", itemLocation));
    }

    // Add pagination cursor if provided
    if (lastDoc) {
      constraints.push(startAfter(lastDoc));
    }

    // Add limit
    constraints.push(limit(pageSize + 1)); // +1 to check if there are more

    const itemsQuery = query(itemsRef, ...constraints);
    const snapshot = await getDocs(itemsQuery);

    const items = [];
    let newLastDoc = null;
    let hasMore = false;

    snapshot.forEach((doc, index) => {
      if (index < pageSize) {
        items.push({ id: doc.id, ...doc.data() });
        newLastDoc = doc;
      } else {
        hasMore = true;
      }
    });

    // Handle the hasMore check properly
    if (snapshot.docs.length > pageSize) {
      hasMore = true;
      newLastDoc = snapshot.docs[pageSize - 1];
    }

    return {
      items,
      lastDoc: newLastDoc,
      hasMore
    };
  } catch (error) {
    console.error("Error fetching approved items:", error);
    throw error;
  }
};

/**
 * Listen to approved items in real-time with server-side limit.
 * Uses a reasonable limit to prevent loading too many items.
 *
 * @param {function} callback - Function to call with the updated items array
 * @param {Object} options - Query options
 * @param {number} options.maxItems - Maximum items to fetch (default: 100)
 * @param {string} options.itemStatus - Filter by status or null for all
 * @returns {function} - Unsubscribe function
 */
export const listenToApprovedItems = (callback, { maxItems = 100, itemStatus = null } = {}) => {
  const itemsRef = collection(db, "items");

  const constraints = [
    where("submissionStatus", "==", "approved"),
    orderBy("itemDate", "desc"),
    limit(maxItems)
  ];

  if (itemStatus && itemStatus !== "All Statuses") {
    constraints.push(where("itemStatus", "==", itemStatus));
  }

  const itemsQuery = query(itemsRef, ...constraints);

  return onSnapshot(itemsQuery, (querySnapshot) => {
    const items = [];
    querySnapshot.forEach((doc) => {
      items.push({ id: doc.id, ...doc.data() });
    });
    callback(items);
  }, (error) => {
    console.error("Error listening to approved items:", error);
  });
};

/**
 * Listen to pending items only - optimized for Admin page.
 *
 * @param {function} callback - Function to call with the updated items array
 * @param {Object} options - Query options
 * @param {string} options.submissionStatus - 'pending', 'approved', 'disapproved', or null for all
 * @param {number} options.maxItems - Maximum items to fetch (default: 50)
 * @returns {function} - Unsubscribe function
 */
export const listenToAdminItems = (callback, { submissionStatus = null, maxItems = 50 } = {}) => {
  const itemsRef = collection(db, "items");

  const constraints = [
    orderBy("itemDate", "desc"),
    limit(maxItems)
  ];

  if (submissionStatus && submissionStatus !== "All Reviews") {
    constraints.unshift(where("submissionStatus", "==", submissionStatus));
  }

  const itemsQuery = query(itemsRef, ...constraints);

  return onSnapshot(itemsQuery, (querySnapshot) => {
    const items = [];
    querySnapshot.forEach((doc) => {
      items.push({ id: doc.id, ...doc.data() });
    });
    callback(items);
  }, (error) => {
    console.error("Error listening to admin items:", error);
  });
};

/**
 * Fetch a single item by ID - optimized for item detail page.
 * Does NOT load all items, just the one needed.
 *
 * @param {string} itemId - The document ID of the item
 * @returns {Promise<Object|null>} - The item data or null if not found
 */
export const fetchItemById = async (itemId) => {
  try {
    const itemRef = doc(db, "items", itemId);
    const itemSnap = await getDoc(itemRef);

    if (itemSnap.exists()) {
      return { id: itemSnap.id, ...itemSnap.data() };
    }
    return null;
  } catch (error) {
    console.error("Error fetching item by ID:", error);
    throw error;
  }
};

/**
 * Listen to a single item in real-time - for item detail page.
 *
 * @param {string} itemId - The document ID of the item
 * @param {function} callback - Function to call with the item data
 * @returns {function} - Unsubscribe function
 */
export const listenToItem = (itemId, callback) => {
  const itemRef = doc(db, "items", itemId);

  return onSnapshot(itemRef, (docSnap) => {
    if (docSnap.exists()) {
      callback({ id: docSnap.id, ...docSnap.data() });
    } else {
      callback(null);
    }
  }, (error) => {
    console.error("Error listening to item:", error);
  });
};

/**
 * Get total count of approved items (for pagination info).
 *
 * @param {Object} filters - Optional filters
 * @returns {Promise<number>} - Total count
 */
export const getApprovedItemsCount = async (filters = {}) => {
  try {
    const itemsRef = collection(db, "items");
    const constraints = [where("submissionStatus", "==", "approved")];

    if (filters.itemStatus && filters.itemStatus !== "All Statuses") {
      constraints.push(where("itemStatus", "==", filters.itemStatus));
    }

    const countQuery = query(itemsRef, ...constraints);
    const snapshot = await getCountFromServer(countQuery);
    return snapshot.data().count;
  } catch (error) {
    console.error("Error getting items count:", error);
    return 0;
  }
};

/**
 * Fetch items for a specific user - for "My Items" page.
 *
 * @param {string} userId - The user's UID
 * @param {number} maxItems - Maximum items to fetch
 * @returns {Promise<Array>} - Array of user's items
 */
export const fetchUserItems = async (userId, maxItems = 50) => {
  try {
    const itemsRef = collection(db, "items");
    const itemsQuery = query(
      itemsRef,
      where("userId", "==", userId),
      orderBy("itemDate", "desc"),
      limit(maxItems)
    );

    const snapshot = await getDocs(itemsQuery);
    const items = [];
    snapshot.forEach((doc) => {
      items.push({ id: doc.id, ...doc.data() });
    });
    return items;
  } catch (error) {
    console.error("Error fetching user items:", error);
    throw error;
  }
};

/**
 * Listen to items for a specific user in real-time.
 *
 * @param {string} userId - The user's UID
 * @param {function} callback - Function to call with the updated items array
 * @returns {function} - Unsubscribe function
 */
export const listenToUserItems = (userId, callback) => {
  const itemsRef = collection(db, "items");
  const itemsQuery = query(
    itemsRef,
    where("userId", "==", userId),
    orderBy("itemDate", "desc"),
    limit(50)
  );

  return onSnapshot(itemsQuery, (querySnapshot) => {
    const items = [];
    querySnapshot.forEach((doc) => {
      items.push({ id: doc.id, ...doc.data() });
    });
    callback(items);
  }, (error) => {
    console.error("Error listening to user items:", error);
  });
};

// Legacy function for backwards compatibility - now with limit
export const listenToItems = (callback) => {
  const itemsRef = collection(db, "items");
  const itemsQuery = query(
    itemsRef,
    orderBy("itemDate", "desc"),
    limit(200) // Reasonable default limit
  );

  return onSnapshot(itemsQuery, (querySnapshot) => {
    const items = [];
    querySnapshot.forEach((doc) => {
      items.push({ id: doc.id, ...doc.data() });
    });
    callback(items);
  }, (error) => {
    console.error("Error fetching items:", error);
  });
};

export { db };
