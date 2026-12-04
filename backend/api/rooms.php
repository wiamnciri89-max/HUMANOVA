
<?php
header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../config/database.php';

$pdo = getPDO();

try {
    $stmt = $pdo->query("
        SELECT
            s.id_salle,
            s.nom_salle,
            s.description,
            d.id_domaine,
            d.nom_domaine,
            d.couleur
        FROM salle s
        JOIN domaine d ON s.id_domaine = d.id_domaine
        ORDER BY s.id_salle
    ");

    echo json_encode($stmt->fetchAll(PDO::FETCH_ASSOC));

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erreur serveur']);
}
