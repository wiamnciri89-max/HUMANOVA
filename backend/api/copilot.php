<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Méthode non autorisée. Utilisez POST.']);
    exit;
}

// Limitation de débit basique par session (Sobriété & Sécurité)
session_start();
$now = time();
$_SESSION['copilot_requests'] = array_filter($_SESSION['copilot_requests'] ?? [], fn($t) => ($now - $t) < 60);
if (count($_SESSION['copilot_requests']) >= 10) {
    http_response_code(429);
    echo json_encode(['error' => 'Limite de sobriété atteinte (10 requêtes/minute).']);
    exit;
}
$_SESSION['copilot_requests'][] = $now;

// Lecture et validation stricte de l'entrée JSON
$rawInput = file_get_contents('php://input');
$payload = json_decode($rawInput, true);
$question = trim((string)($payload['question'] ?? ''));

if ($question === '' || mb_strlen($question) > 400) {
    http_response_code(400);
    echo json_encode(['error' => 'Question invalide (entre 1 et 400 caractères).']);
    exit;
}

// Récupération de la clé API côté serveur uniquement (variable d'environnement)
$apiKey = getenv('HUMANOVA_AI_API_KEY') ?: '';
$apiEndpoint = getenv('HUMANOVA_AI_ENDPOINT') ?: 'https://api.openai.com/v1/chat/completions';
$modelName = getenv('HUMANOVA_AI_MODEL') ?: 'gpt-4o-mini';

// Si aucune clé serveur n'est configurée, renvoyer 503 pour déclencher proprement le mode dégradé frontend
if ($apiKey === '') {
    http_response_code(503);
    echo json_encode([
        'status' => 'degraded',
        'reason' => 'Service IA distant non configuré sur cet environnement local.'
    ]);
    exit;
}

// Chargement du contexte strict du musée (RAG minimaliste)
$inventionsJson = @file_get_contents(__DIR__ . '/../../frontend/data/inventions.json') ?: '[]';

$systemPrompt = <<<PROMPT
Tu es le Guide-Conservateur IA du musée numérique HUMANOVA (période 2006-2046).
RÈGLES STRICTES :
1. Réponds uniquement à partir du catalogue fourni ci-dessous. N'invente jamais de faits ou de sources.
2. Distingue toujours explicitement les faits avérés (2006-2026) des projections fictives (2027-2046).
3. Si la question porte sur un sujet hors musée, une année hors 2006-2046 (ex: 1998 ou 2080) ou une invention absente du catalogue, déclare clairement ton incertitude et les limites de ta base.
4. Réponds au format JSON strict : {"answer": "...", "certainty": "high|prospective|uncertain", "recommendedId": null|int, "recommendedRoom": null|string}
Catalogue HUMANOVA : {$inventionsJson}
PROMPT;

$ch = curl_init($apiEndpoint);
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST => true,
    CURLOPT_TIMEOUT => 8,
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $apiKey
    ],
    CURLOPT_POSTFIELDS => json_encode([
        'model' => $modelName,
        'temperature' => 0.2,
        'max_tokens' => 300,
        'messages' => [
            ['role' => 'system', 'content' => $systemPrompt],
            ['role' => 'user', 'content' => $question]
        ]
    ])
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($response === false || $httpCode >= 400) {
    http_response_code(502);
    echo json_encode(['status' => 'degraded', 'reason' => 'API IA temporairement indisponible.']);
    exit;
}

$data = json_decode($response, true);
$content = $data['choices'][0]['message']['content'] ?? '';
$parsed = json_decode($content, true);

if (!is_array($parsed) || !isset($parsed['answer'])) {
    http_response_code(502);
    echo json_encode(['status' => 'degraded', 'reason' => 'Réponse IA non conforme au contrat JSON.']);
    exit;
}

echo json_encode([
    'status' => 'ai',
    'model' => $modelName,
    'answer' => htmlspecialchars($parsed['answer'], ENT_QUOTES, 'UTF-8'),
    'certainty' => $parsed['certainty'] ?? 'uncertain',
    'recommendedId' => $parsed['recommendedId'] ?? null,
    'recommendedRoom' => $parsed['recommendedRoom'] ?? null
]);