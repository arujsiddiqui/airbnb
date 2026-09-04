import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

export const addBooking = async (userId, booking) => {
  await addDoc(
    collection(db, "users", userId, "bookings"),
    booking
  );
};

export const getBookings = async (userId) => {
  const snapshot = await getDocs(
    collection(db, "users", userId, "bookings")
  );

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const deleteBooking = async (userId, bookingId) => {
  await deleteDoc(
    doc(db, "users", userId, "bookings", bookingId)
  );
};