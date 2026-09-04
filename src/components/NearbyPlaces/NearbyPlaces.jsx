function NearbyPlaces({ nearby }) {
  if (!nearby?.length) return null;

  return (
    <>
      <hr style={{ margin: "40px 0" }} />

      <h2>Nearby Places</h2>

      <ul>
        {nearby.map((place, index) => (
          <li key={index}>
            📍 {place}
          </li>
        ))}
      </ul>
    </>
  );
}

export default NearbyPlaces;