// Get the token from localStorage
export const getToken = () => {
  return localStorage.getItem("token");
};

// Decode JWT to get the user role
export const getUserRole = () => {
  const token = getToken();
  if (!token) return null;

  try {  
    // JWT payload is the second part of the token (after splitting by ".")
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role; // USER, TRAINER, or ADMIN
  } catch (error) {
    console.error("Failed to decode token:", error);
    return null;
  }
};

// Check if user is logged in
export const isAuthenticated = () => {
  return !!getToken();
};

// Optional: remove token on logout
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "/login";
};
