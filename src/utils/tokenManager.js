const ACCESS_TOKEN_KEY = 'cdma_access_token';

export const getToken = () => {
  return window.localStorage.getItem(ACCESS_TOKEN_KEY);
};

export const setToken = (token) => {
  if (token) {
    window.localStorage.setItem(ACCESS_TOKEN_KEY, token);
  } else {
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
  }
};

export const clearToken = () => {
  window.localStorage.removeItem(ACCESS_TOKEN_KEY);
};
