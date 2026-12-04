import { getAllInventions } from './inventionService.js';
import { getRooms } from './statisticsService.js';

const COPILOT_API = '../backend/api/copilot.php';

/**
 * Interroge le copilote (API sécurisée avec repli automatique sur moteur local sobre)
 * @param {string} question
 * @param {boolean} forceOfflineMode
 */
export async function askCopilot(question, forceOfflineMode = false) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) {
    throw new Error('Veuillez saisir une question.');
  }

  // 1. Tentative via le proxy PHP sécurisé (sauf si mode sobriété local activé)
  if (!forceOfflineMode) {
    try {
      const response = await fetch(COPILOT_API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: cleanQuestion })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.status === 'ai') {
          return {
            mode: 'IA Serveur Sécurisée',
            answer: data.answer,
            certainty: data.certainty,
            recommendedId: data.recommendedId,
            recommendedRoom: data.recommendedRoom,
            limitations: 'Réponse générée par LLM contraint au catalogue HUMANOVA.'
          };
        }
      }
    } catch (_) {
      // Silencieux : bascule immédiate vers le mode dégradé local
    }
  }

  // 2. Mode dégradé local (Continuité de service 100 % garantie sans IA externe)
  return runLocalFallbackEngine(cleanQuestion);
}

/**
 * Moteur déterministe local (Zero-API / Sobriété numérique)
 * Analyse l'intention, détecte les requêtes pièges et interroge les JSON du musée.
 */
async function runLocalFallbackEngine(question) {
  const q = question.toLowerCase();
  const [inventions, rooms] = await Promise.all([getAllInventions(), getRooms()]);

  // Détection d'une année hors périmètre (ex: 1995, 2080, 3000) -> Requête piège
  const yearMatch = q.match(/\b(1[0-9]{3}|20[0-9]{2}|2[1-9][0-9]{2})\b/);
  if (yearMatch) {
    const askedYear = Number(yearMatch[1]);
    if (askedYear < 2006 || askedYear > 2046) {
      return {
        mode: 'Mode Dégradé Local (Sobriété)',
        certainty: 'uncertain',
        answer: `Incertitude signalée : l'année ${askedYear} sort du périmètre éditorial d'HUMANOVA (2006–2046). Par principe de rigueur documentaire, je ne peux ni inventer ni extrapoler d'événements en dehors de cette fenêtre temporelle.`,
        recommendedId: null,
        recommendedRoom: null,
        limitations: 'Périmètre strict limité aux archives 2006–2026 et projections 2027–2046.'
      };
    }
  }

  // Détection de sujets hors périmètre (météo, bourse, diagnostic médical, recette...)
  const outOfScopeKeywords = ['météo', 'bourse', 'bitcoin', 'recette', 'symptôme', 'diagnostic', 'président', 'football'];
  if (outOfScopeKeywords.some(kw => q.includes(kw))) {
    return {
      mode: 'Mode Dégradé Local (Sobriété)',
      certainty: 'uncertain',
      answer: `Limite de compétence : je suis uniquement le Guide-Conservateur du musée HUMANOVA. Je ne dispose d'aucune donnée temps réel ni expertise extérieure aux collections scientifiques et prospectives exposées ici.`,
      recommendedId: null,
      recommendedRoom: null,
      limitations: 'Assistant spécialisé (non généraliste) sans accès Internet temps réel.'
    };
  }

  // Recherche par correspondance de mots-clés sur les inventions
  const keywords = q
    .replace(/[?.,!;:'"()]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length > 3);

  let bestItem = null;
  let bestScore = 0;

  for (const item of inventions) {
    const haystack = `${item.title} ${item.category} ${item.description} ${item.year}`.toLowerCase();
    let score = 0;
    for (const kw of keywords) {
      if (haystack.includes(kw)) score += 2;
    }
    if (q.includes('futur') || q.includes('2046') || q.includes('projection')) {
      if (item.type === 'fiction') score += 1;
    }
    if (q.includes('réel') || q.includes('histoire') || q.includes('source')) {
      if (item.type === 'real') score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestItem = item;
    }
  }

  if (bestItem && bestScore >= 2) {
    const isReal = bestItem.type === 'real';
    const matchingRoom = rooms.find(r => r.category === bestItem.category);
    return {
      mode: 'Mode Dégradé Local (Sobriété)',
      certainty: isReal ? 'high' : 'prospective',
      answer: isReal
        ? `D'après nos archives historiques (${bestItem.year}), « ${bestItem.title} » est un fait avéré de la galerie ${bestItem.category}. ${bestItem.description}`
        : `Attention — Projection prospective (${bestItem.year}) : « ${bestItem.title} » est un scénario imaginé pour le futur (non réalisé à ce jour) dans la galerie ${bestItem.category}. ${bestItem.description}`,
      recommendedId: bestItem.id,
      recommendedRoom: matchingRoom ? matchingRoom.category : bestItem.category,
      limitations: 'Réponse extraite localement depuis le catalogue JSON vérifié (sans appel LLM).'
    };
  }

  // Recherche par salle thématique
  const matchedRoom = rooms.find(r =>
    keywords.some(kw => `${r.name} ${r.summary}`.toLowerCase().includes(kw))
  );

  if (matchedRoom) {
    return {
      mode: 'Mode Dégradé Local (Sobriété)',
      certainty: 'high',
      answer: `Je vous recommande de visiter la ${matchedRoom.number} (${matchedRoom.name}) : ${matchedRoom.summary}`,
      recommendedId: null,
      recommendedRoom: matchedRoom.category,
      limitations: 'Orientation thématique basée sur l’index local des 6 salles.'
    };
  }

  // Réponse par défaut honnête en cas d'ambiguïté
  return {
    mode: 'Mode Dégradé Local (Sobriété)',
    certainty: 'uncertain',
    answer: `Je n'ai pas trouvé de correspondance exacte dans le catalogue d'HUMANOVA pour cette formulation. Essayez de mentionner un domaine (IA, médecine, espace, environnement) ou une année entre 2006 et 2046.`,
    recommendedId: null,
    recommendedRoom: null,
    limitations: 'Le catalogue actuel contient 11 pièces emblématiques documentées.'
  };
}