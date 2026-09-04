const configuredAdminEmail =
  import.meta.env.VITE_ADMIN_EMAIL || "arujsiddiqui22@gmail.com";

export const ADMIN_EMAIL = configuredAdminEmail.trim().toLowerCase();

export const isAdminUser = (user) => {
  if (!user?.email || !ADMIN_EMAIL) return false;
  return user.email.trim().toLowerCase() === ADMIN_EMAIL;
};
