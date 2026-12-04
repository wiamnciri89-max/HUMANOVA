/**
 * Point central d'accès réseau (JSON local en mode dev, prêt pour PHP API)
 */
export async function fetchJson(path) {
  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Erreur réseau (${response.status}) sur ${path}`);
  }
  return response.json();
}