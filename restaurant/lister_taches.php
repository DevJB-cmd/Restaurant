<?php
require 'config.php';

$stmt = $pdo->query("SELECT nom FROM taches ORDER BY date_creation DESC");
while ($row = $stmt->fetch()) {
    echo "<li>" . htmlspecialchars($row['nom']) . "</li>";
}
?>
