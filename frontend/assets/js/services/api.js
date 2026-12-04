const API_BASE = '../backend/api';

/**
 * Interroge l'API PHP en priorité, avec bascule automatique sur le fichier JSON local si indisponible
 */
export async function fetchWithFallback(apiEndpoint, fallbackJsonPath) {
  try {
    const response = await fetch(`${API_BASE}/${apiEndpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    if (data && data.error) {
      throw new Error(data.error);
    }
    return { data, source: 'api' };
  } catch (err) {
    console.warn(`Bascule sur le cache local (${fallbackJsonPath}) : ${err.message}`);
    const fallbackResponse = await fetch(fallbackJsonPath);
    if (!fallbackResponse.ok) {
      throw new Error(`Impossible de charger ${fallbackJsonPath}`);
    }
    const data = await fallbackResponse.json();
    return { data, source: 'local' };
  }
}

/**
 * Charge un fichier JSON local (utilisé par statisticsService.js)
 */
export async function fetchJson(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Impossible de charger ${path} (HTTP ${response.status})`);
  }
  return response.json();
}
