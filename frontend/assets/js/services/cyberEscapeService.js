/**
 * Service métier : Cyber Escape Challenge (Défi AMAN Technologies x SupNum)
 * Architecture modulaire ES6 - Validation par empreinte SHA-256 (Web Crypto API)
 */

export const CYBER_MISSIONS = [
  {
    id: 1,
    category: 'Web Security & DevSecOps',
    title: 'Épreuve 01 — Faille dans le terminal des visiteurs',
    story: 'Un intrus tente d’injecter un script malveillant via le livre d’or numérique de la Salle 01. Analysez cet extrait JavaScript déployé sur le serveur du musée :',
    artifact: `// Extrait : guestbook.js
function afficherMessage(inputUtilisateur) {
  const zone = document.getElementById('mur-visiteurs');
  zone.innerHTML = "<p>" + inputUtilisateur + "</p>";
}`,
    question: 'Quel type de vulnérabilité critique permet ici d’exécuter du JavaScript arbitraire dans le navigateur des autres visiteurs ? (3 lettres)',
    hint: 'Acronyme anglais de Cross-Site Scripting.',
    // Empreinte SHA-256 de "xss"
    answerHash: '85767626833c95b126502c0366c9646d1249a7f3750217505044922f27a1b30a',
    explanation: 'Correct ! L’utilisation de innerHTML sans échappement expose l’application à une faille XSS (Cross-Site Scripting). En SLAM, on utilise textContent ou un échappement strict côté serveur.'
  },
  {
    id: 2,
    category: 'Cryptography',
    title: 'Épreuve 02 — Transmission chiffrée depuis 2046',
    story: 'Le noyau temporel d’HUMANOVA a reçu un paquet d’urgence encodé en Base64 depuis l’an 2046. Décodez la charge utile ci-dessous pour obtenir le mot de passe d’amorçage :',
    artifact: `Charge utile interceptée (Base64) :
RkFJVEVTX05PVVNfUkVWRVI=`,
    question: 'Quelle est la phrase secrète en clair contenue dans ce message Base64 ? (Respectez les underscores ou espaces)',
    hint: 'Dans la console de votre navigateur (F12), vous pouvez tester atob("...") ou utiliser un décodeur Base64.',
    // Empreinte SHA-256 de "faites_nous_rever"
    answerHash: '1f234a1f4a3c36e5013254203121437c66622f580b2a5851326a73409f4c4698',
    explanation: 'Bien joué ! Le décodage Base64 révèle « FAITES_NOUS_REVER », le mot d’ordre de la 20e édition de la Nuit de l’Info 2026.'
  },
  {
    id: 3,
    category: 'Network Security & Digital Forensics',
    title: 'Épreuve 03 — Analyse des logs du pare-feu Zero-Trust',
    story: 'Le SOC d’AMAN Technologies a isolé 4 connexions suspectes sur le serveur d’archives du musée. Identifiez l’adresse IP source qui effectue une attaque par force brute (codes HTTP 401 répétés) :',
    artifact: `[03:14:01] SRC=192.168.1.45  DST=10.0.0.12 PROTO=HTTPS STATUS=200
[03:14:02] SRC=172.16.40.8   DST=10.0.0.12 PROTO=HTTPS STATUS=200
[03:14:03] SRC=185.220.101.4 DST=10.0.0.12 PROTO=SSH   STATUS=401 (Failed)
[03:14:03] SRC=185.220.101.4 DST=10.0.0.12 PROTO=SSH   STATUS=401 (Failed)
[03:14:04] SRC=185.220.101.4 DST=10.0.0.12 PROTO=SSH   STATUS=401 (Failed)
[03:14:05] SRC=10.10.2.19    DST=10.0.0.12 PROTO=HTTPS STATUS=304`,
    question: 'Quelle adresse IPv4 doit être immédiatement bannie par le pare-feu ?',
    hint: 'Repérez l’adresse IP externe qui génère plusieurs échecs d’authentification SSH (STATUS=401) à la seconde.',
    // Empreinte SHA-256 de "185.220.101.4"
    answerHash: '47c2345c445c8a2c240c806a5c0c49a7f34e8c9e4f58f9d60730e27153564c6b',
    explanation: 'Exact ! L’IP 185.220.101.4 mène un bruteforce SSH. Le blocage automatique (Fail2Ban / règles Zero-Trust) protège désormais les archives 2006–2046.'
  }
];

/**
 * Calcule le hash SHA-256 hexadécimal d'une chaîne normalisée
 */
async function sha256(text) {
  const normalized = text.trim().toLowerCase().replace(/\s+/g, '_');
  const encoder = new TextEncoder();
  const data = encoder.encode(normalized);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Vérifie la réponse du joueur sans stocker les secrets en clair dans la logique de comparaison
 */
export async function verifyMissionAnswer(missionIndex, userInput) {
  const mission = CYBER_MISSIONS[missionIndex];
  if (!mission || !userInput.trim()) {
    return { valid: false, message: 'Veuillez saisir une réponse avant de valider.' };
  }

  const userHash = await sha256(userInput);
  // Tolérance pour l'énigme 2 si l'utilisateur tape des espaces au lieu des underscores
  const altHash = await sha256(userInput.trim().toLowerCase());

  const isCorrect = userHash === mission.answerHash || altHash === mission.answerHash;

  return {
    valid: isCorrect,
    message: isCorrect ? mission.explanation : 'Accès refusé : signature incorrecte. Analysez l’indice ou les logs.'
  };
}