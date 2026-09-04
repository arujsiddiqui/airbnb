function CancellationPolicy({ cancellation }) {
  if (!cancellation) return null;

  return (
    <>
      <h2>Cancellation Policy</h2>

      <p>{cancellation}</p>
    </>
  );
}

export default CancellationPolicy;