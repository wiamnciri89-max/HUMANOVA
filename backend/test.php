
<?php
require_once __DIR__ . '/config/database.php';

try {
    $pdo = getPDO();

    echo "Connexion à HUMANOVA réussie !";

    $stmt = $pdo->query("SHOW TABLES");

    echo "<h3>Tables disponibles :</h3>";

    while ($table = $stmt->fetch(PDO::FETCH_NUM)) {
        echo $table[0] . "<br>";
    }

} catch (PDOException $e) {
    echo "Erreur : " . $e->getMessage();
}
