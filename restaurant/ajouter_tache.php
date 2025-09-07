<?php
require 'config.php';

if (isset($_POST['tache']) && !empty(trim($_POST['tache']))) {
    $tache = trim($_POST['tache']);
    $stmt = $pdo->prepare("INSERT INTO taches (nom) VALUES (?)");
    $stmt->execute([$tache]);
}
?>
