function ThingsToKnow({ thingsToKnow }) {
  if (!thingsToKnow?.length) return null;

  return (
    <>
      <hr style={{ margin: "40px 0" }} />

      <h2>Things to Know</h2>

      <ul>
        {thingsToKnow.map((item, index) => (
          <li key={index}>
            ✅ {item}
          </li>
        ))}
      </ul>
    </>
  );
}

export default ThingsToKnow;