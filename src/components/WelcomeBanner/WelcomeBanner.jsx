function WelcomeBanner({ currentUser }) {
  if (!currentUser) return null;

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "20px",
        fontSize: "20px",
        fontWeight: "bold",
        color: "#ff385c",
      }}
    >
      👋 Welcome,{" "}
      {currentUser.displayName || currentUser.email}
    </div>
  );
}

export default WelcomeBanner;