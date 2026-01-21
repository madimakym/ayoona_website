import { getFromLocalStorage, setToLocalStorage, removeFromLocalStorage } from './localStorage';

const AUTH_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  REFRESH_TOKEN: 'refresh_token',
} as const;



export const getAuthToken = (): string | null => {
  return getFromLocalStorage<string>(AUTH_KEYS.TOKEN);
};


export const setAuthToken = (token: string): boolean => {
  return setToLocalStorage(AUTH_KEYS.TOKEN, token);
};

export const removeAuthToken = (): boolean => {
  return removeFromLocalStorage(AUTH_KEYS.TOKEN);
};

/**
 * Récupérer le refresh token
 */
export const getRefreshToken = (): string | null => {
  return getFromLocalStorage<string>(AUTH_KEYS.REFRESH_TOKEN);
};

/**
 * Sauvegarder le refresh token
 */
export const setRefreshToken = (token: string): boolean => {
  return setToLocalStorage(AUTH_KEYS.REFRESH_TOKEN, token);
};

/**
 * Supprimer le refresh token
 */
export const removeRefreshToken = (): boolean => {
  return removeFromLocalStorage(AUTH_KEYS.REFRESH_TOKEN);
};

/**
 * Vérifier si l'utilisateur est authentifié
 */
export const isAuthenticated = (): boolean => {
  const token = getAuthToken();
  return !!(token && token.length > 0);
};

/**
 * Nettoyer toutes les données d'authentification
 */
export const clearAuthData = (): void => {
  removeAuthToken(); removeRefreshToken();
};

/**
 * Récupérer les headers d'authentification pour les requêtes API
 */
export const getAuthHeaders = (): Record<string, string> => {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};