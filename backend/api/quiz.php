
<?php
header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../config/database.php';

$pdo = getPDO();

try {
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {

        $stmt = $pdo->query("
            SELECT
                q.id_question,
                q.enonce,
                q.difficulte,
                q.id_domaine,
                r.id_reponse,
                r.texte_reponse
            FROM question q
            JOIN reponse r ON q.id_question = r.id_question
            ORDER BY q.id_question
        ");

        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));

    } elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {

        $data = json_decode(file_get_contents('php://input'), true);

        $stmt = $pdo->prepare("
            SELECT est_correcte
            FROM reponse
            WHERE id_reponse = ? AND id_question = ?
        ");

        $stmt->execute([
            $data['id_reponse'],
            $data['id_question']
        ]);

        $result = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$result) {
            http_response_code(404);
            echo json_encode(['error' => 'Réponse introuvable']);
        } else {
            echo json_encode([
                'correct' => (bool) $result['est_correcte']
            ]);
        }

    } else {
        http_response_code(405);
        echo json_encode(['error' => 'Méthode non autorisée']);
    }

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erreur serveur']);
}
