const API_URL = "http://localhost:5000/api";

export const login = async (credentials) => {
  // Mock implementation for testing
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ token: 'fake-token', user: { id: 1, email: credentials.email } });
    }, 100);
  });
};

export const register = async (userData) => {
  // Mock implementation for testing
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ token: 'fake-token', user: { id: 1, email: userData.email } });
    }, 100);
  });
};
