<?php
require_once __DIR__ . '/config/database.php';

$pdo = getPDO();
$nb = $pdo->query('SELECT COUNT(*) FROM innovation')->fetchColumn();
echo "Connexion OK : $nb innovations";