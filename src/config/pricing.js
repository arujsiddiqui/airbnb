export const MAX_NIGHTLY_PRICE = 1500;
export const CLEANING_FEE = 500;
export const SERVICE_FEE = 300;

export const normalizeNightlyPrice = (value) => {
  const price = Number(value);
  if (!Number.isFinite(price) || price <= 0) return 0;

  // Keep already-affordable prices unchanged. Older catalogue prices above
  // the new limit are reduced while keeping their relative differences.
  if (price <= MAX_NIGHTLY_PRICE) return price;

  return Math.min(
    MAX_NIGHTLY_PRICE,
    Math.max(500, Math.round((price * 0.3) / 50) * 50)
  );
};
