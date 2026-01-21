/**
 * Utilitaires pour gérer le localStorage de manière sécurisée
 */

// Vérifier si on est côté client
const isClient = typeof window !== 'undefined';

/**
 * Récupérer une valeur du localStorage
 * @param key - Clé du localStorage
 * @param defaultValue - Valeur par défaut si la clé n'existe pas
 * @returns La valeur ou la valeur par défaut
 */
export const getFromLocalStorage = <T>(key: string, defaultValue?: T): T | null => {
  if (!isClient) return defaultValue || null;
  
  try {
    const item = window.localStorage.getItem(key);
    if (item === null) return defaultValue || null;
    
    // Essayer de parser en JSON, sinon retourner la string
    try {
      return JSON.parse(item);
    } catch {
      return item as unknown as T;
    }
  } catch (error) {
    console.error(`Erreur lors de la lecture du localStorage pour la clé "${key}":`, error);
    return defaultValue || null;
  }
};

/**
 * Sauvegarder une valeur dans le localStorage
 * @param key - Clé du localStorage
 * @param value - Valeur à sauvegarder
 * @returns true si la sauvegarde a réussi, false sinon
 */
export const setToLocalStorage = <T>(key: string, value: T): boolean => {
  if (!isClient) return false;
  
  try {
    const serializedValue = typeof value === 'string' ? value : JSON.stringify(value);
    window.localStorage.setItem(key, serializedValue);
    return true;
  } catch (error) {
    console.error(`Erreur lors de la sauvegarde dans le localStorage pour la clé "${key}":`, error);
    return false;
  }
};

/**
 * Supprimer une valeur du localStorage
 * @param key - Clé à supprimer
 * @returns true si la suppression a réussi, false sinon
 */
export const removeFromLocalStorage = (key: string): boolean => {
  if (!isClient) return false;
  
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Erreur lors de la suppression du localStorage pour la clé "${key}":`, error);
    return false;
  }
};

/**
 * Vider complètement le localStorage
 * @returns true si le nettoyage a réussi, false sinon
 */
export const clearLocalStorage = (): boolean => {
  if (!isClient) return false;
  
  try {
    window.localStorage.clear();
    return true;
  } catch (error) {
    console.error('Erreur lors du nettoyage du localStorage:', error);
    return false;
  }
};

/**
 * Vérifier si une clé existe dans le localStorage
 * @param key - Clé à vérifier
 * @returns true si la clé existe, false sinon
 */
export const hasInLocalStorage = (key: string): boolean => {
  if (!isClient) return false;
  
  try {
    return window.localStorage.getItem(key) !== null;
  } catch (error) {
    console.error(`Erreur lors de la vérification du localStorage pour la clé "${key}":`, error);
    return false;
  }
};

/**
 * Obtenir toutes les clés du localStorage
 * @returns Array des clés ou array vide
 */
export const getLocalStorageKeys = (): string[] => {
  if (!isClient) return [];
  
  try {
    const keys: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const key = window.localStorage.key(i);
      if (key) keys.push(key);
    }
    return keys;
  } catch (error) {
    console.error('Erreur lors de la récupération des clés du localStorage:', error);
    return [];
  }
};

/**
 * Obtenir la taille du localStorage en bytes
 * @returns Taille en bytes ou 0
 */
export const getLocalStorageSize = (): number => {
  if (!isClient) return 0;
  
  try {
    let total = 0;
    for (const key in window.localStorage) {
      if (window.localStorage.hasOwnProperty(key)) {
        total += window.localStorage[key].length + key.length;
      }
    }
    return total;
  } catch (error) {
    console.error('Erreur lors du calcul de la taille du localStorage:', error);
    return 0;
  }
};