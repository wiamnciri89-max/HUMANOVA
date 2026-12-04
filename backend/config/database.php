<?php
declare(strict_types=1);

/**
 * Connexion à la base de données HUMANOVA.
 */

function getPDO(): PDO
{
    $host = 'localhost';
    $dbname = 'humanova';
    $user = 'root';
    $password = '';

    $dsn = "mysql:host={$host};dbname={$dbname};charset=utf8mb4";

    try {
        $pdo = new PDO($dsn, $user, $password, [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,

            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,

            PDO::ATTR_EMULATE_PREPARES => false,
        ]);

        return $pdo;

    } catch (PDOException $e) {

        // Enregistrer le détail technique dans le journal PHP.
        error_log('Erreur connexion HUMANOVA : ' . $e->getMessage());

        throw new RuntimeException(
            'Impossible de se connecter à la base de données.'
        );
    }
}
