import { db } from "../firebase";

import {
  doc,
  setDoc,
  deleteDoc,
  getDocs,
  collection,
} from "firebase/firestore";

// Add property to wishlist
export const addToWishlist = async (userId, property) => {
  await setDoc(
    doc(db, "users", userId, "wishlist", property.id.toString()),
    property
  );
};

// Remove property from wishlist
export const removeFromWishlist = async (userId, propertyId) => {
  await deleteDoc(
    doc(db, "users", userId, "wishlist", propertyId.toString())
  );
};

// Get wishlist
export const getWishlist = async (userId) => {
  const snapshot = await getDocs(
    collection(db, "users", userId, "wishlist")
  );

  return snapshot.docs.map((doc) => doc.data());
};