
<?php
header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../config/database.php';

$pdo = getPDO();

try {
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $stmt = $pdo->query("
            SELECT i.*, s.nom_salle, d.nom_domaine
            FROM innovation i
            JOIN salle s ON i.id_salle = s.id_salle
            JOIN domaine d ON s.id_domaine = d.id_domaine
            ORDER BY i.annee ASC
        ");

        echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));
    }

    elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $data = json_decode(file_get_contents('php://input'), true);

        $stmt = $pdo->prepare("
            INSERT INTO innovation
            (titre, description, annee, type_innovation,
             importance, id_salle, besoin)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ");

        $stmt->execute([
            $data['titre'],
            $data['description'] ?? null,
            $data['annee'],
            $data['type_innovation'] ?? 'reelle',
            $data['importance'] ?? 3,
            $data['id_salle'],
            $data['besoin'] ?? null
        ]);

        echo json_encode([
            'success' => true,
            'id' => $pdo->lastInsertId()
        ]);
    }

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erreur serveur']);
}
