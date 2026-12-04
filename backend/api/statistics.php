
<?php
header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../config/database.php';

$pdo = getPDO();

try {
    $stats = [];

    $stats['total_innovations'] = (int) $pdo
        ->query("SELECT COUNT(*) FROM innovation")
        ->fetchColumn();

    $stats['innovations_reelles'] = (int) $pdo
        ->query("SELECT COUNT(*) FROM innovation WHERE type_innovation = 'reelle'")
        ->fetchColumn();

    $stats['innovations_fictives'] = (int) $pdo
        ->query("SELECT COUNT(*) FROM innovation WHERE type_innovation = 'fictive'")
        ->fetchColumn();

    $stats['total_salles'] = (int) $pdo
        ->query("SELECT COUNT(*) FROM salle")
        ->fetchColumn();

    $stats['total_domaines'] = (int) $pdo
        ->query("SELECT COUNT(*) FROM domaine")
        ->fetchColumn();

    $stats['total_questions'] = (int) $pdo
        ->query("SELECT COUNT(*) FROM question")
        ->fetchColumn();

    $stats['total_sources'] = (int) $pdo
        ->query("SELECT COUNT(*) FROM source")
        ->fetchColumn();

    echo json_encode($stats);

} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erreur serveur']);
}
