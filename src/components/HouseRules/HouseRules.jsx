function HouseRules({ houseRules }) {
  if (!houseRules?.length) return null;

  return (
    <>
      <h2>House Rules</h2>

      <ul>
        {houseRules.map((rule, index) => (
          <li key={index}>{rule}</li>
        ))}
      </ul>
    </>
  );
}

export default HouseRules;