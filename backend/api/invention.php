
<?php
header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../config/database.php';

$pdo = getPDO();

$id = filter_input(INPUT_GET, 'id', FILTER_VALIDATE_INT);

if (!$id) {
    http_response_code(400);
    echo json_encode(['error' => 'Identifiant invalide']);
    exit;
}

try {
    $method = $_SERVER['REQUEST_METHOD'];

    if ($method === 'GET') {
        $stmt = $pdo->prepare("
            SELECT i.*, s.nom_salle, d.nom_domaine
            FROM innovation i
            JOIN salle s ON i.id_salle = s.id_salle
            JOIN domaine d ON s.id_domaine = d.id_domaine
            WHERE i.id_innovation = ?
        ");
        $stmt->execute([$id]);

        echo json_encode($stmt->fetch(PDO::FETCH_ASSOC));

    } elseif ($method === 'PUT') {
        $data = json_decode(file_get_contents('php://input'), true);

        $stmt = $pdo->prepare("
            UPDATE innovation
            SET titre = ?, description = ?, annee = ?,
                type_innovation = ?, importance = ?,
                id_salle = ?, besoin = ?
            WHERE id_innovation = ?
        ");

        $stmt->execute([
            $data['titre'],
            $data['description'] ?? null,
            $data['annee'],
            $data['type_innovation'],
            $data['importance'] ?? 3,
            $data['id_salle'],
            $data['besoin'] ?? null,
            $id
        ]);

        echo json_encode(['success' => true]);

    } elseif ($method === 'DELETE') {
        $stmt = $pdo->prepare(
            "DELETE FROM innovation WHERE id_innovation = ?"
        );
        $stmt->execute([$id]);

        echo json_encode(['success' => true]);

    } else {
        http_response_code(405);
        echo json_encode(['error' => 'Méthode non autorisée']);
    }

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erreur serveur']);
}
