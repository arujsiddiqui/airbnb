import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { properties } from "../../data/seedProperties";

function SeedProperties() {
  const [loading, setLoading] = useState(false);

  const handleSeed = async () => {
    try {
      setLoading(true);

      for (const property of properties) {
        await addDoc(
          collection(db, "properties"),
          property
        );
      }

      alert("✅ Properties uploaded successfully!");
    } catch (error) {
      console.log(error);
      alert("❌ Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <button
        onClick={handleSeed}
        disabled={loading}
        style={{
          padding: "20px 40px",
          fontSize: "22px",
          cursor: "pointer",
        }}
      >
        {loading
          ? "Uploading..."
          : "Seed Database"}
      </button>
    </div>
  );
}

export default SeedProperties;