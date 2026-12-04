
<?php
header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../config/database.php';

$pdo = getPDO();

$q = trim($_GET['q'] ?? '');

if ($q === '') {
    echo json_encode([]);
    exit;
}

try {
    $stmt = $pdo->prepare("
        SELECT
            i.id_innovation,
            i.titre,
            i.description,
            i.annee,
            i.type_innovation,
            i.importance,
            s.nom_salle,
            d.nom_domaine
        FROM innovation i
        JOIN salle s ON i.id_salle = s.id_salle
        JOIN domaine d ON s.id_domaine = d.id_domaine
        WHERE i.titre LIKE ?
           OR i.description LIKE ?
           OR d.nom_domaine LIKE ?
        ORDER BY i.annee ASC
    ");

    $search = "%$q%";

    $stmt->execute([$search, $search, $search]);

    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erreur serveur']);
}
