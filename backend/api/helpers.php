<?php
declare(strict_types=1);

/**
 * Fonctions communes aux API HUMANOVA.
 */

header('Content-Type: application/json; charset=utf-8');

function jsonResponse(
    array $data,
    int $status = 200
): void {
    http_response_code($status);

    echo json_encode(
        $data,
        JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES
    );

    exit;
}

function getJsonInput(): array
{
    $content = file_get_contents('php://input');

    $data = json_decode($content, true);

    if (!is_array($data)) {
        jsonResponse([
            'success' => false,
            'error' => 'Données JSON invalides.'
        ], 400);
    }

    return $data;
}

function getPDOConnection(): PDO
{
    require_once __DIR__ . '/../config/database.php';

    return getPDO();
}

function methodNotAllowed(array $allowedMethods): void
{
    header('Allow: ' . implode(', ', $allowedMethods));

    jsonResponse([
        'success' => false,
        'error' => 'Méthode HTTP non autorisée.'
    ], 405);
}

function serverError(Throwable $e): void
{
    error_log('Erreur API HUMANOVA : ' . $e->getMessage());

    jsonResponse([
        'success' => false,
        'error' => 'Une erreur serveur est survenue.'
    ], 500);
}
