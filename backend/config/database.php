<?php
declare(strict_types=1);

function getPDO(): PDO
{
    $host   = 'localhost';
    $dbname = 'humanova';
    $user   = 'root';
    $pass   = '';   // vide par défaut sur XAMPP/WAMP, à adapter sinon

    $dsn = "mysql:host=$host;dbname=$dbname;charset=utf8mb4";

    try {
        return new PDO($dsn, $user, $pass, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
    } catch (PDOException $e) {
        http_response_code(500);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['error' => 'Connexion à la base impossible']);
        exit;
    }
}