import {
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import {
  getHostProperties,
  deleteProperty,
} from "../../services/propertyService";
import { toast } from "react-toastify";
import "./HostDashboard.css";

function HostDashboard() {
  const { currentUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProperties = useCallback(async () => {
    if (!currentUser) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);

      const data = await getHostProperties(
        currentUser.uid
      );

      setProperties(data);
    } catch (error) {
      console.log(error);
      toast.error("Failed to load properties.");
    } finally {
      setLoading(false);
    }
  }, [currentUser]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadProperties();
  }, [loadProperties]);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Delete this property?"
    );

    if (!confirmDelete) return;

    try {
      await deleteProperty(id);

      toast.success("Property deleted!");

      await loadProperties();
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete property.");
    }
  };

  if (loading) {
    return (
      <div className="host-dashboard">
        <h2>Loading...</h2>
      </div>
    );
  }

  return (
    <div className="host-dashboard">
      <div className="dashboard-header">
        <h1>My Properties</h1>

        <button
          className="add-property-btn"
          onClick={() =>
            navigate("/host/add-property")
          }
        >
          + Add Property
        </button>
      </div>

      {properties.length === 0 ? (
        <div className="empty-properties">
          <h2>No properties yet.</h2>
          <p>Start hosting today!</p>
        </div>
      ) : (
        properties.map((property) => (
          <div
            key={property.id}
            className="host-property-card"
          >
            <img
              src={property.image}
              alt={property.place}
            />

            <div className="property-info">
              <h2>{property.place}</h2>

              <p>
                ₹
                {Number(
                  property.price
                ).toLocaleString()}{" "}
                / night
              </p>
            </div>

            <div className="property-actions">
              <button
                onClick={() =>
                  navigate(
                    `/host/edit/${property.id}`
                  )
                }
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() =>
                  handleDelete(property.id)
                }
              >
                Delete
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default HostDashboard;