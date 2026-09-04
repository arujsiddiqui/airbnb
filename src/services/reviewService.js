import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";

// ============================
// Add Review
// ============================
export const addReview = async (
  propertyId,
  review
) => {
  await addDoc(
    collection(
      db,
      "properties",
      String(propertyId),
      "reviews"
    ),
    review
  );
};

// ============================
// Get Reviews
// ============================
export const getReviews = async (
  propertyId
) => {
  const reviewsRef = collection(
    db,
    "properties",
    String(propertyId),
    "reviews"
  );

  const q = query(
    reviewsRef,
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

// ============================
// Update Review
// ============================
export const updateReview = async (
  propertyId,
  reviewId,
  updatedReview
) => {
  const reviewRef = doc(
    db,
    "properties",
    String(propertyId),
    "reviews",
    reviewId
  );

  await updateDoc(reviewRef, updatedReview);
};

// ============================
// Delete Review
// ============================
export const deleteReview = async (
  propertyId,
  reviewId
) => {
  await deleteDoc(
    doc(
      db,
      "properties",
      String(propertyId),
      "reviews",
      reviewId
    )
  );
};