export const getToken = () => {
  return localStorage.getItem("token");
};

export const getUserRole = () => {
  const token = getToken();
  if (!token) return null;

  try {  
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role; 
  } catch (error) {
    console.error("Failed to decode token:", error);
    return null;
  }
};

export const isAuthenticated = () => {
  return !!getToken();
};


export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  window.location.href = "/login";
};
