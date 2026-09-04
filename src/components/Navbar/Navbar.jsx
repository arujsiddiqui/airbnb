import { ThemeContext } from "../../context/ThemeContext";
import { FaMoon, FaSun } from "react-icons/fa";
import { useState, useContext, useEffect, useRef } from "react";
import "./Navbar.css";
import {
  FaAirbnb,
  FaSearch,
  FaGlobe,
  FaUserCircle,
} from "react-icons/fa";
import { HiMenu } from "react-icons/hi";

import { AuthContext } from "../../context/AuthContext";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { isAdminUser } from "../../config/admin";

function Navbar() {
  const [showMenu, setShowMenu] = useState(false);

  const { currentUser } = useContext(AuthContext);
  const { darkMode, toggleTheme } = useContext(ThemeContext);

  const navigate = useNavigate();

  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setShowMenu(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);

      toast.success("Logged out successfully!");

      navigate("/login");
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <nav className="navbar">
      {/* Logo */}

      <div
        className="logo"
        onClick={() => navigate("/")}
      >
        <FaAirbnb />
        <h2>airbnb</h2>
      </div>

      {/* Search */}

      <div className="navbar-search">
        <span>Anywhere</span>

        <div className="divider"></div>

        <span>Any week</span>

        <div className="divider"></div>

        <span>Add guests</span>

        <button>
          <FaSearch />
        </button>
      </div>

      {/* Right */}

      <div
        className="right-menu"
        ref={menuRef}
      >
        {currentUser && isAdminUser(currentUser) && (
          <button
            className="host-btn"
            onClick={() => navigate("/host")}
          >
            Become a Host
          </button>
        )}

       <div
  className="theme-toggle"
  onClick={toggleTheme}
>
  {darkMode ? <FaSun /> : <FaMoon />}
</div>

<FaGlobe />

        <div
          className="menu"
          onClick={() =>
            setShowMenu((prev) => !prev)
          }
        >
          <HiMenu />
          <FaUserCircle />
        </div>

        {showMenu && (
          <div className="dropdown-menu">
            {currentUser ? (
              <>
                <h4>{currentUser.displayName}</h4>

                <p>{currentUser.email}</p>

                <hr />

                <p
                  onClick={() => {
                    setShowMenu(false);
                    navigate("/profile");
                  }}
                >
                  👤 Profile
                </p>

                <p
                  onClick={() => {
                    setShowMenu(false);
                    navigate("/wishlist");
                  }}
                >
                  ❤️ Wishlist
                </p>

                <p
                  onClick={() => {
                    setShowMenu(false);
                    navigate("/mytrips");
                  }}
                >
                  ✈️ My Trips
                </p>

{isAdminUser(currentUser) && (
                <p
                  onClick={() => {
                    setShowMenu(false);
                    navigate("/host");
                  }}
                >
                  🏠 Host Dashboard
                </p>
              )}

                <p
                  className="logout"
                  onClick={async () => {
                    setShowMenu(false);
                    await handleLogout();
                  }}
                >
                  🚪 Logout
                </p>
              </>
            ) : (
              <>
                <p
                  onClick={() => {
                    setShowMenu(false);
                    navigate("/login");
                  }}
                >
                  Login
                </p>

                <p
                  onClick={() => {
                    setShowMenu(false);
                    navigate("/signup");
                  }}
                >
                  Sign Up
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;