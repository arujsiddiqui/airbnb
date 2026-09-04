import WelcomeBanner from "../../components/WelcomeBanner/WelcomeBanner";
import {
  useContext,
  useState,
  useEffect,
} from "react";
import { AuthContext } from "../../context/AuthContext";

import Navbar from "../../components/Navbar/Navbar";
import SearchBar from "../../components/SearchBar/SearchBar";
import Categories from "../../components/Categories/Categories";
import PropertyGrid from "../../components/PropertyGrid/PropertyGrid";

import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";

import "./Home.css";
import ResultsCount from "../../components/ResultsCount/ResultsCount";

function Home() {
  const { currentUser } = useContext(AuthContext);

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");

  useEffect(() => {
    const loadProperties = async () => {
      try {
        const snapshot = await getDocs(
          collection(db, "properties")
        );

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Highest rated first
        data.sort(
          (a, b) => (b.rating || 0) - (a.rating || 0)
        );

        setProperties(data);
        console.log(data.length);
console.log(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    loadProperties();
  }, []);

  const filteredProperties = properties.filter(
    (property) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        property.place
          ?.toLowerCase()
          .includes(searchText) ||
        property.location
          ?.toLowerCase()
          .includes(searchText);

      const matchesCategory =
        selectedCategory === "All" ||
        property.category === selectedCategory ||
        !property.category;

      return (
        matchesSearch && matchesCategory
      );
    }
  );

  if (loading) {
    return (
      <>
        <Navbar />

        <h2
          style={{
            textAlign: "center",
            marginTop: "80px",
          }}
        >
          Loading properties...
        </h2>
      </>
    );
  }

  return (
    <>
      <Navbar />

     <WelcomeBanner currentUser={currentUser} />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <Categories
        selected={selectedCategory}
        setSelected={setSelectedCategory}
      />

      <ResultsCount
  count={filteredProperties.length}
/>

      <PropertyGrid
  properties={filteredProperties}
/>
    </>
  );
}

export default Home;