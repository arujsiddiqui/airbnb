import SeedProperties from "./pages/SeedProperties/SeedProperties";

import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Property from "./pages/Property/Property";
import Checkout from "./pages/Checkout/Checkout";
import Payment from "./pages/Payment/Payment";
import BookingSuccess from "./pages/BookingSuccess/BookingSuccess";
import BookingDetails from "./pages/BookingDetails/BookingDetails";

import Signup from "./pages/Signup/Signup";
import Login from "./pages/Login/Login";
import Wishlist from "./pages/Wishlist/Wishlist";
import MyTrips from "./pages/MyTrips/MyTrips";
import Profile from "./pages/Profile/Profile";

import HostDashboard from "./pages/HostDashboard/HostDashboard";
import AddProperty from "./pages/AddProperty/AddProperty";

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import AdminRoute from "./components/AdminRoute/AdminRoute";

function App() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Property Details */}
      <Route path="/property/:id" element={<Property />} />

      {/* Checkout */}
      <Route
        path="/checkout"
        element={
          <ProtectedRoute>
            <Checkout />
          </ProtectedRoute>
        }
      />

      {/* Payment */}
      <Route
        path="/payment"
        element={
          <ProtectedRoute>
            <Payment />
          </ProtectedRoute>
        }
      />

      {/* Booking Success */}
      <Route
        path="/booking-success"
        element={
          <ProtectedRoute>
            <BookingSuccess />
          </ProtectedRoute>
        }
      />

      {/* Booking Details */}
      <Route
        path="/booking/:id"
        element={
          <ProtectedRoute>
            <BookingDetails />
          </ProtectedRoute>
        }
      />

      {/* Authentication */}
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />

      {/* Wishlist */}
      <Route
        path="/wishlist"
        element={
          <ProtectedRoute>
            <Wishlist />
          </ProtectedRoute>
        }
      />

      {/* My Trips */}
      <Route
        path="/mytrips"
        element={
          <ProtectedRoute>
            <MyTrips />
          </ProtectedRoute>
        }
      />

      {/* Profile */}
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* Host Dashboard */}
      <Route
        path="/host"
        element={
          <AdminRoute>
            <HostDashboard />
          </AdminRoute>
        }
      />

      {/* Add Property */}
      <Route
        path="/host/add-property"
        element={
          <AdminRoute>
            <AddProperty />
          </AdminRoute>
        }
      />

      <Route
  path="/seed"
  element={<SeedProperties />}
/>
    </Routes>
  );
}

export default App;