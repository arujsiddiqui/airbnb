import "./Categories.css";

import {
  FaUmbrellaBeach,
  FaMountain,
  FaCity,
  FaWater,
  FaSnowflake,
} from "react-icons/fa";

import { GiCastle } from "react-icons/gi";

const categories = [
  {
    name: "All",
    icon: "🏠",
  },
  {
    name: "Beach",
    icon: <FaUmbrellaBeach />,
  },
  {
    name: "Mountains",
    icon: <FaMountain />,
  },
  {
    name: "City",
    icon: <FaCity />,
  },
  {
    name: "Lake",
    icon: <FaWater />,
  },
  {
    name: "Heritage",
    icon: <GiCastle />,
  },
  {
    name: "Snow",
    icon: <FaSnowflake />,
  },
];

function Categories({ selected, setSelected }) {
  return (
    <div className="categories">
      {categories.map((category) => (
        <button
          key={category.name}
          className={
            selected === category.name
              ? "category-card active"
              : "category-card"
          }
          onClick={() => setSelected(category.name)}
        >
          <span className="category-icon">
            {category.icon}
          </span>

          <span className="category-name">
            {category.name}
          </span>
        </button>
      ))}
    </div>
  );
}

export default Categories;