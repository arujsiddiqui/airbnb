function ResultsCount({ count }) {
  return (
    <p
      style={{
        marginLeft: "40px",
        marginBottom: "20px",
        color: "#666",
        fontWeight: "500",
      }}
    >
      {count} stay{count !== 1 ? "s" : ""} found
    </p>
  );
}

export default ResultsCount;