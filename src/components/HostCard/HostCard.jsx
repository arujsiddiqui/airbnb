import {
  FaStar,
  FaGlobe,
  FaBolt,
} from "react-icons/fa";
import "./HostCard.css";

function HostCard({ host }) {
  if (!host) return null;

  return (
    <div className="host-card">
      <div className="host-header">
        <img
          src={host.image}
          alt={host.name}
          className="host-image"
        />

        <div>
          <h2>
            Hosted by {host.name}
          </h2>

          <p className="host-subtitle">
            {host.superhost && (
              <>
                <FaStar className="gold" />
                Superhost
              </>
            )}
          </p>
        </div>
      </div>

      <hr />

      <div className="host-info">
        <div>
          <strong>Hosting Since</strong>
          <span>{host.hostingSince}</span>
        </div>

        <div>
          <strong>Response Rate</strong>
          <span>{host.responseRate}</span>
        </div>

        <div>
          <strong>Response Time</strong>
          <span>{host.responseTime}</span>
        </div>

        <div>
          <strong>
            <FaGlobe />
            Languages
          </strong>

          <span>
            {host.languages.join(", ")}
          </span>
        </div>
      </div>

      <p className="host-bio">
        {host.bio}
      </p>

      <button className="contact-btn">
        <FaBolt />
        Contact Host
      </button>
    </div>
  );
}

export default HostCard;