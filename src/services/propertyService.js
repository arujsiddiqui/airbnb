import { db } from "../firebase";
import { normalizeNightlyPrice } from "../config/pricing";

import {
  collection,
  addDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
} from "firebase/firestore";

// ---------------- Add Property ----------------

export const addProperty = async (property) => {
  const docRef = await addDoc(
    collection(db, "properties"),
    property
  );

  return docRef.id;
};

// ---------------- Get All Properties ----------------

const normalizeProperty = (property) => ({
  ...property,
  price: normalizeNightlyPrice(property.price),
});

export const getAllProperties = async () => {
  const snapshot = await getDocs(
    collection(db, "properties")
  );

  return snapshot.docs.map((doc) =>
    normalizeProperty({
      id: doc.id,
      ...doc.data(),
    })
  );
};

// ---------------- Get Host Properties ----------------

export const getHostProperties = async (hostId) => {
  const q = query(
    collection(db, "properties"),
    where("hostId", "==", hostId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) =>
    normalizeProperty({
      id: doc.id,
      ...doc.data(),
    })
  );
};

// ---------------- Update Property ----------------

export const updateProperty = async (
  propertyId,
  updatedData
) => {
  await updateDoc(
    doc(db, "properties", propertyId),
    updatedData
  );
};

// ---------------- Delete Property ----------------

export const deleteProperty = async (
  propertyId
) => {
  await deleteDoc(
    doc(db, "properties", propertyId)
  );
};