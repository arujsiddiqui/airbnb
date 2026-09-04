import { signOut } from "firebase/auth";
import { auth } from "../../firebase";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/AuthContext";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import { getWishlist } from "../../services/wishlistService";
import { getBookings } from "../../services/bookingService";

import "./Profile.css";

function Profile() {
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [wishlistCount, setWishlistCount] = useState(0);
  const [tripCount, setTripCount] = useState(0);

  useEffect(() => {
    const loadProfileData = async () => {
      if (!currentUser) return;

      try {
        const wishlist = await getWishlist(currentUser.uid);
        const bookings = await getBookings(currentUser.uid);

        setWishlistCount(wishlist.length);
        setTripCount(bookings.length);
      } catch (error) {
        console.log(error);
      }
    };

    loadProfileData();
  }, [currentUser]);

  const handleLogout = async () => {
  try {
    await signOut(auth);

    toast.success("Logged out successfully!");

    navigate("/login");
  } catch (error) {
    toast.error(error.message);
  }
};

const memberSince = currentUser?.metadata?.creationTime
  ? new Date(currentUser.metadata.creationTime).toLocaleDateString(
      "en-US",
      {
        year: "numeric",
        month: "long",
        day: "numeric",
      }
    )
  : "Not Available";


  return (
    <>
      <Navbar />

      <div className="profile-container">
        <div className="profile-card">

          <div className="avatar">
            {currentUser?.displayName
              ? currentUser.displayName.charAt(0).toUpperCase()
              : "U"}
          </div>

          <h1>{currentUser?.displayName || "User"}</h1>

          <p className="email">
            {currentUser?.email}
          </p>

          <div className="stats">

            <div className="stat-box">
              <h2>❤️</h2>
              <h3>{wishlistCount}</h3>
              <p>Wishlist</p>
            </div>

            <div className="stat-box">
              <h2>🧳</h2>
              <h3>{tripCount}</h3>
              <p>Trips</p>
            </div>

            <div className="stat-box">
              <h2>✅</h2>
              <h3>Verified</h3>
              <p>Account</p>
            </div>

          </div>

          <hr />

          <div className="member">
            <h3>📅 Member Since</h3>
            <p>{memberSince}</p>
          </div>

                  <button
          className="logout-btn"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Profile;